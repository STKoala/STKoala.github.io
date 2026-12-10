/**
 * Konata Live2D-style WebGL2 ArtMesh Renderer
 * Zero-dependency vanilla JS renderer that renders each character layer as a subdivided
 * deformable triangle mesh (ArtMesh), with optional wireframe visualization and 2.5D depth explode.
 */

export class WebGLMeshEngine {
  constructor(canvas, worldWidth = 680, worldHeight = 1080) {
    this.canvas = canvas;
    this.worldWidth = worldWidth;
    this.worldHeight = worldHeight;
    this.gl = null;
    this.program = null;
    this.wireProgram = null;
    this.textures = new Map();
    this.meshes = new Map();
    this.totalVertices = 0;
    this.totalTriangles = 0;

    this._initGL();
  }

  _initGL() {
    const gl = this.canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      throw new Error("WebGL2 is required for the Live2D mesh engine.");
    }
    this.gl = gl;

    const vsSrc = `#version 300 es
      precision highp float;
      in vec2 a_pos;
      in vec2 a_uv;
      uniform vec2 u_resolution;
      out vec2 v_uv;
      void main() {
        vec2 zeroToOne = a_pos / u_resolution;
        vec2 clip = zeroToOne * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
        v_uv = a_uv;
      }
    `;

    const fsSrc = `#version 300 es
      precision highp float;
      in vec2 v_uv;
      uniform sampler2D u_tex;
      uniform float u_opacity;
      uniform vec3 u_tint;
      out vec4 outColor;
      void main() {
        vec4 c = texture(u_tex, v_uv);
        float a = c.a * u_opacity;
        outColor = vec4(c.rgb * u_tint * u_opacity, a);
      }
    `;

    const wireVsSrc = `#version 300 es
      precision highp float;
      in vec2 a_pos;
      in vec2 a_uv;
      uniform vec2 u_resolution;
      out vec2 v_uv;
      void main() {
        v_uv = a_uv;
        vec2 clip = (a_pos / u_resolution) * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
      }
    `;

    const wireFsSrc = `#version 300 es
      precision highp float;
      in vec2 v_uv;
      uniform sampler2D u_tex;
      uniform vec4 u_color;
      out vec4 outColor;
      void main() {
        float a = u_color.a * smoothstep(0.04, 0.7, texture(u_tex, v_uv).a);
        outColor = vec4(u_color.rgb * a, a);
      }
    `;

    this.program = this._createProgram(vsSrc, fsSrc);
    this.wireProgram = this._createProgram(wireVsSrc, wireFsSrc);

    this.loc = {
      pos: gl.getAttribLocation(this.program, "a_pos"),
      uv: gl.getAttribLocation(this.program, "a_uv"),
      res: gl.getUniformLocation(this.program, "u_resolution"),
      tex: gl.getUniformLocation(this.program, "u_tex"),
      opacity: gl.getUniformLocation(this.program, "u_opacity"),
      tint: gl.getUniformLocation(this.program, "u_tint"),
    };

    this.wireLoc = {
      pos: gl.getAttribLocation(this.wireProgram, "a_pos"),
      uv: gl.getAttribLocation(this.wireProgram, "a_uv"),
      tex: gl.getUniformLocation(this.wireProgram, "u_tex"),
      res: gl.getUniformLocation(this.wireProgram, "u_resolution"),
      color: gl.getUniformLocation(this.wireProgram, "u_color"),
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  _compileShader(type, src) {
    const gl = this.gl;
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`Shader compile error: ${log}`);
    }
    return shader;
  }

  _createProgram(vsSrc, fsSrc) {
    const gl = this.gl;
    const vs = this._compileShader(gl.VERTEX_SHADER, vsSrc);
    const fs = this._compileShader(gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(prog);
      throw new Error(`Program link error: ${log}`);
    }
    return prog;
  }

  /**
   * Load an HTMLImageElement into a WebGL2 texture.
   */
  uploadTexture(id, img) {
    const gl = this.gl;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    this.textures.set(id, { tex, img });
  }

  /**
   * Create a subdivided ArtMesh grid (cols x rows quads) for a layer.
   */
  createGridMesh(id, cols, rows) {
    const gl = this.gl;
    const vertCount = (cols + 1) * (rows + 1);
    const uvs = new Float32Array(vertCount * 2);
    const positions = new Float32Array(vertCount * 2);

    let ptr = 0;
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        uvs[ptr++] = u;
        uvs[ptr++] = v;
      }
    }

    const triIndices = new Uint16Array(cols * rows * 6);
    const wireIndices = new Uint16Array((cols * rows * 3 + cols + rows) * 2);
    let ti = 0;
    let wi = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i00 = r * (cols + 1) + c;
        const i10 = i00 + 1;
        const i01 = i00 + (cols + 1);
        const i11 = i01 + 1;

        triIndices[ti++] = i00;
        triIndices[ti++] = i10;
        triIndices[ti++] = i01;
        triIndices[ti++] = i10;
        triIndices[ti++] = i11;
        triIndices[ti++] = i01;

        // Interior edges belong to two cells. Emit each edge once.
        wireIndices[wi++] = i00; wireIndices[wi++] = i10;
        wireIndices[wi++] = i00; wireIndices[wi++] = i01;
        wireIndices[wi++] = i10; wireIndices[wi++] = i01;
        if (c === cols - 1) {
          wireIndices[wi++] = i10; wireIndices[wi++] = i11;
        }
        if (r === rows - 1) {
          wireIndices[wi++] = i01; wireIndices[wi++] = i11;
        }
      }
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, positions.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.loc.pos);
    gl.vertexAttribPointer(this.loc.pos, 2, gl.FLOAT, false, 0, 0);

    const uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(this.loc.uv);
    gl.vertexAttribPointer(this.loc.uv, 2, gl.FLOAT, false, 0, 0);

    const triBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triIndices, gl.STATIC_DRAW);

    const wireVao = gl.createVertexArray();
    gl.bindVertexArray(wireVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(this.wireLoc.pos);
    gl.vertexAttribPointer(this.wireLoc.pos, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.enableVertexAttribArray(this.wireLoc.uv);
    gl.vertexAttribPointer(this.wireLoc.uv, 2, gl.FLOAT, false, 0, 0);

    const wireBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wireBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, wireIndices, gl.STATIC_DRAW);

    gl.bindVertexArray(null);

    const mesh = {
      id,
      cols,
      rows,
      vertCount,
      triCount: cols * rows * 2,
      wireCount: wireIndices.length,
      uvs,
      positions,
      triIndices,
      vao,
      wireVao,
      posBuf,
      triBuf,
      wireBuf,
    };
    this.meshes.set(id, mesh);
    return mesh;
  }

  resize(cssWidth, cssHeight, dpr = window.devicePixelRatio || 1) {
    const pw = Math.max(1, Math.round(cssWidth * dpr));
    const ph = Math.max(1, Math.round(cssHeight * dpr));
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
    this.gl.viewport(0, 0, pw, ph);
  }

  beginFrame() {
    const gl = this.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    this.totalVertices = 0;
    this.totalTriangles = 0;
  }

  /**
   * Compute screen-space transform mapping virtual worldWidth x worldHeight cleanly inside canvas.
   */
  getViewportMapping() {
    const cw = this.canvas.width;
    const ch = this.canvas.height;
    const scale = Math.min(cw * 0.98 / this.worldWidth, ch * 0.99 / this.worldHeight);
    const offsetX = (cw - this.worldWidth * scale) * 0.5;
    const offsetY = (ch - this.worldHeight * scale) * 0.5;
    return { cw, ch, scale, offsetX, offsetY };
  }

  // Test a rendered triangle in canvas pixels, then sample its source alpha.
  hitTest(id, x, y) {
    const mesh = this.meshes.get(id);
    const texture = this.textures.get(id);
    if (!mesh || !texture) return null;
    const { positions, uvs, triIndices } = mesh;
    for (let i = 0; i < triIndices.length; i += 3) {
      const a = triIndices[i] * 2;
      const b = triIndices[i + 1] * 2;
      const c = triIndices[i + 2] * 2;
      const ax = positions[a];
      const ay = positions[a + 1];
      const bx = positions[b] - ax;
      const by = positions[b + 1] - ay;
      const cx = positions[c] - ax;
      const cy = positions[c + 1] - ay;
      const area = bx * cy - by * cx;
      if (Math.abs(area) < 0.0001) continue;
      const px = x - ax;
      const py = y - ay;
      const weightB = (px * cy - py * cx) / area;
      const weightC = (bx * py - by * px) / area;
      const weightA = 1 - weightB - weightC;
      if (Math.min(weightA, weightB, weightC) < -0.00001) continue;

      const u = uvs[a] * weightA + uvs[b] * weightB + uvs[c] * weightC;
      const v = uvs[a + 1] * weightA + uvs[b + 1] * weightB + uvs[c + 1] * weightC;
      const { img } = texture;
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (!texture.pixels) {
        const reader = document.createElement("canvas");
        reader.width = w;
        reader.height = h;
        const ctx = reader.getContext("2d");
        ctx.drawImage(img, 0, 0);
        texture.pixels = ctx.getImageData(0, 0, w, h).data;
      }
      const texX = Math.min(w - 1, Math.max(0, Math.floor(u * w)));
      const texY = Math.min(h - 1, Math.max(0, Math.floor(v * h)));
      if (texture.pixels[(texY * w + texX) * 4 + 3] >= 80) return { u, v };
    }
    return null;
  }

  /**
   * Draw one deformed ArtMesh layer.
   * `deformVertex(u, v, out)` writes world-space [x, y] into `out`.
   */
  drawMesh(meshId, textureId, deformVertex, options = {}) {
    const gl = this.gl;
    const mesh = this.meshes.get(meshId);
    const texObj = this.textures.get(textureId);
    if (!mesh || !texObj) return;

    const { opacity = 1.0, tint = [1, 1, 1], wireframe = false, wireColor = [0.22, 0.92, 0.85, 0.42] } = options;
    const { cw, ch, scale, offsetX, offsetY } = this.getViewportMapping();

    const pos = mesh.positions;
    const tmp = [0, 0];
    let idx = 0;
    for (let r = 0; r <= mesh.rows; r++) {
      const v = r / mesh.rows;
      for (let c = 0; c <= mesh.cols; c++) {
        const u = c / mesh.cols;
        deformVertex(u, v, tmp);
        pos[idx++] = offsetX + tmp[0] * scale;
        pos[idx++] = offsetY + tmp[1] * scale;
      }
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.posBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);

    // Textured ArtMesh pass
    gl.useProgram(this.program);
    gl.uniform2f(this.loc.res, cw, ch);
    gl.uniform1f(this.loc.opacity, opacity);
    gl.uniform3f(this.loc.tint, tint[0], tint[1], tint[2]);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texObj.tex);
    gl.uniform1i(this.loc.tex, 0);

    gl.bindVertexArray(mesh.vao);
    gl.drawElements(gl.TRIANGLES, mesh.triCount * 3, gl.UNSIGNED_SHORT, 0);

    this.totalVertices += mesh.vertCount;
    this.totalTriangles += mesh.triCount;

    // Optional Live2D wireframe overlay pass
    if (wireframe) {
      gl.useProgram(this.wireProgram);
      gl.uniform2f(this.wireLoc.res, cw, ch);
      gl.uniform1i(this.wireLoc.tex, 0);
      gl.uniform4f(this.wireLoc.color, wireColor[0], wireColor[1], wireColor[2], wireColor[3] * opacity);
      gl.bindVertexArray(mesh.wireVao);
      gl.drawElements(gl.LINES, mesh.wireCount, gl.UNSIGNED_SHORT, 0);
    }

    gl.bindVertexArray(null);
  }
}
