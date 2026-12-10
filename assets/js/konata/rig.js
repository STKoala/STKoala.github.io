/**
 * Konata Izumi 2.5D Multi-Layer Live2D Rig (1:1 Pixel-Faithful Edition)
 * Uses all 20 layers sliced directly from the original illustration at exact native
 * rest coordinates (scale = 1.0), with 2.5D spherical head parallax, independent
 * side-lock pendulum physics, seamless ':3' mouth open/close, and 2.5D layer explode.
 */

export const WORLD_W = 680;
export const WORLD_H = 1680;

// Offset mapping original 589x1024 illustration cleanly into 700x1080 world space
// (leaves generous margins on left/right/top for sweeping bangs, ahoge bounce, and sway)
export const OX = 45.5;
export const OY = 216;

export const LAYER_DEFS = [
  { id: "back_hair",       label: "后发 Back Hair",        group: "hair",   z: -4.2, parallax: -0.95, cols: 12, rows: 16, wireColor: [0.15, 0.78, 1.0, 0.42] },
  { id: "leg_lifted",      label: "抬起的腿 Raised Leg",    group: "body", z: -3.8, parallax: -0.40, cols: 8, rows: 12, wireColor: [0.95, 0.76, 0.55, 0.48] },
  { id: "leg_standing",    label: "支撑腿 Standing Leg",     group: "body", z: -3.6, parallax: -0.35, cols: 6, rows: 12, wireColor: [0.95, 0.76, 0.55, 0.48] },
  { id: "bag",             label: "书包 School Bag",       group: "outfit", z: -3.2, parallax: -0.45, cols: 6,  rows: 8,  wireColor: [0.65, 0.75, 1.0, 0.42] },
  { id: "torso_lining",    label: "衣摆内侧 Hem Lining",    group: "body",   z: -2.5, parallax: 0, cols: 10, rows: 4, wireColor: [0.82, 0.76, 0.91, 0.42] },
  { id: "skirt",           label: "百褶裙 Skirt",          group: "outfit", z: -2.2, parallax: -0.20, cols: 10, rows: 8,  wireColor: [0.35, 0.85, 0.95, 0.42] },
  { id: "arm_left",        label: "右臂 Right Arm",        group: "body",   z: -1.4, parallax: -0.08, cols: 6,  rows: 10, wireColor: [1.0, 0.78, 0.55, 0.42] },
  { id: "torso",           label: "水手服上衣 Torso",      group: "body",   z: -0.6, parallax:  0.00, cols: 10, rows: 10, wireColor: [0.95, 0.92, 0.75, 0.42] },
  { id: "arm_right",       label: "左臂 Left Arm",         group: "body",   z: -0.1, parallax:  0.05, cols: 6,  rows: 10, wireColor: [1.0, 0.78, 0.55, 0.42] },
  { id: "ribbon",          label: "橙色领结 Ribbon",       group: "outfit", z:  0.5, parallax:  0.26, cols: 8,  rows: 8,  wireColor: [1.0, 0.65, 0.15, 0.55] },
  { id: "head",            label: "头部基础 Head Base",    group: "face",   z:  1.4, parallax:  0.10, cols: 10, rows: 10, wireColor: [1.0, 0.72, 0.62, 0.48] },
  { id: "eye_left",        label: "右眼 Right Eye",        group: "face",   z:  2.2, parallax:  0.75, cols: 8,  rows: 4,  wireColor: [0.35, 1.0, 0.65, 0.65] },
  { id: "eye_right",       label: "左眼 Left Eye",         group: "face",   z:  2.2, parallax:  0.75, cols: 8,  rows: 4,  wireColor: [0.35, 1.0, 0.65, 0.65] },
  { id: "nose",            label: "鼻子 Nose",             group: "face",   z:  2.4, parallax:  0.92, cols: 2,  rows: 2,  wireColor: [1.0, 0.6, 0.6, 0.5] },
  { id: "mole",            label: "泪痣 Mole",             group: "face",   z:  2.3, parallax:  0.68, cols: 2,  rows: 2,  wireColor: [1.0, 0.45, 0.75, 0.6] },
  { id: "mouth_open",      label: "口腔舌头 Mouth Cavity", group: "face",   z:  2.35, parallax: 0.82, cols: 8,  rows: 6,  wireColor: [1.0, 0.45, 0.45, 0.6] },
  { id: "mouth_lip",       label: "猫嘴上唇 :3 Upper Lip", group: "face",   z:  2.55, parallax: 0.85, cols: 10, rows: 4,  wireColor: [1.0, 0.3, 0.55, 0.65] },
  { id: "side_lock_left",  label: "右鬓角长发 Side Lock R",group: "hair",   z:  3.0, parallax:  0.88, cols: 6,  rows: 14, wireColor: [0.22, 0.96, 0.86, 0.55] },
  { id: "side_lock_right", label: "左鬓角长发 Side Lock L",group: "hair",   z:  3.0, parallax:  0.88, cols: 6,  rows: 14, wireColor: [0.22, 0.96, 0.86, 0.55] },
  { id: "ahoge",           label: "呆毛 Ahoge",            group: "hair",   z:  3.25, parallax: 0.55, cols: 6,  rows: 8,  wireColor: [0.2, 0.95, 0.95, 0.55] },
  { id: "front_hair",      label: "前刘海 Front Hair",     group: "hair",   z:  3.6, parallax:  0.95, cols: 14, rows: 12, wireColor: [0.15, 0.96, 0.82, 0.48] },
  { id: "brow_left",       label: "右眉 Right Brow",       group: "face",   z:  4.1, parallax:  1.05, cols: 6,  rows: 3,  wireColor: [1.0, 0.95, 0.25, 0.65] },
  { id: "brow_right",      label: "左眉 Left Brow",        group: "face",   z:  4.1, parallax:  1.05, cols: 6,  rows: 3,  wireColor: [1.0, 0.95, 0.25, 0.65] },
];

export const EXPRESSIONS = {
  smug: {
    name: "得意 Smug",
    eyeSmile: 0.0,
    browY: 0.0,
    browTilt: 0.0,
    mouthOpen: 1.0,   // 1.0 = exact original illustration open ':3' mouth!
    mouthForm: 0.0,
    headBiasZ: 0.0,
    headBiasY: 0.0,
  },
  catSmile: {
    name: "猫嘴 :3",
    eyeSmile: 0.85,
    browY: 0.28,
    browTilt: -0.35,
    mouthOpen: 0.0,
    mouthForm: 0.65,
    headBiasZ: 3.5,
    headBiasY: 1.5,
  },
  excited: {
    name: "元气 Happy",
    eyeSmile: 1.0,
    browY: 0.68,
    browTilt: -0.5,
    mouthOpen: 1.22,
    mouthForm: 0.85,
    headBiasZ: -4.5,
    headBiasY: 5.0,
  },
  shy: {
    name: "害羞 Shy",
    eyeSmile: 0.35,
    browY: 0.42,
    browTilt: -0.82,
    mouthOpen: 0.12,
    mouthForm: -0.15,
    headBiasZ: 7.5,
    headBiasY: -6.5,
  },
  talk: {
    name: "说话 Talk",
    eyeSmile: 0.18,
    browY: 0.2,
    browTilt: -0.18,
    mouthOpen: 0.72,
    mouthForm: 0.25,
    headBiasZ: 0.0,
    headBiasY: 0.0,
  },
};

function rot2D(x, y, px, py, rad) {
  const dx = x - px;
  const dy = y - py;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [px + dx * c - dy * s, py + dx * s + dy * c];
}

export class KonataRig {
  constructor(engine, physics, manifest) {
    this.engine = engine;
    this.physics = physics;
    this.manifest = manifest;

    // Live2D parameters (defaults match exact original pose!)
    this.params = {
      angleX: 0,
      angleY: 0,
      angleZ: 0,
      bodyX: 0,
      bodyZ: 0,
      breath: 0.5,
      eyeSmile: 0,
      eyeBlink: 0,
      browY: 0,
      browTilt: 0,
      mouthOpen: 1.0,
      mouthForm: 0.0,
      wind: 0.14,
      explode: 0,
    };

    this.target = { ...this.params };
    this.manualOverrides = new Set();

    this.options = {
      followMouse: true,
      breathing: true,
      autoBlink: true,
      physicsEnabled: true,
      wireframe: false,
      showSparkles: true,
      talkMode: false,
      micLipSync: false,
    };

    this.activeExpression = "smug";
    this.visibility = new Map();
    for (const def of LAYER_DEFS) {
      this.visibility.set(def.id, true);
    }

    this.time = 0;
    this.blinkTimer = 2.6;
    this.blinkPhase = 0;
    this.reactionTimer = 0;
    this.reactionType = null;
    this.sparkleBurst = 0;
    this.micLevel = 0;

    this.pointerX = 0;
    this.pointerY = 0;
    this.pointerActive = false;
    this.dragPose = null;

    this.layerScreenCenters = new Map();

    // Build all ArtMeshes
    for (const def of LAYER_DEFS) {
      this.engine.createGridMesh(def.id, def.cols, def.rows);
    }
    this.engine.createGridMesh("sparkle_quad", 2, 2);

    // Initialize floating sparkle metadata directly from original Image 1 positions!
    this.sparkles = (manifest.sparkles || []).map((sp, i) => ({
      texKey: `sparkle_${i}`,
      x: sp.cx + OX,
      y: sp.cy + OY,
      w: sp.w,
      h: sp.h,
      plane: sp.cx > 450 && sp.cy > 400 ? "front" : i % 2 === 0 ? "front" : "back",
      depth: i % 2 === 0 ? 1.8 : -1.5,
      phase: i * 1.15 + 0.4,
      speed: 0.85 + (i % 4) * 0.18,
      spin: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 3) * 0.06),
    }));
  }

  setExpression(key) {
    const exp = EXPRESSIONS[key];
    if (!exp) return;
    this.activeExpression = key;
    this.options.talkMode = key === "talk";
    this.manualOverrides.delete("eyeSmile");
    this.manualOverrides.delete("browY");
    this.manualOverrides.delete("mouthOpen");
    this.target.eyeSmile = exp.eyeSmile;
    this.target.browY = exp.browY;
    this.target.browTilt = exp.browTilt;
    this.target.mouthOpen = exp.mouthOpen;
    this.target.mouthForm = exp.mouthForm;
    if (key === "excited") {
      this.sparkleBurst = 1.0;
      this.physics.triggerHeadPat();
    }
  }

  toggleTapExpression() {
    this.setExpression(this.activeExpression === "smug" ? "catSmile" : "smug");
  }

  setManualParam(key, value) {
    this.manualOverrides.add(key);
    this.target[key] = value;
  }

  clearManualParam(key) {
    this.manualOverrides.delete(key);
  }

  setPointer(nx, ny, active = true) {
    this.pointerX = Math.max(-1, Math.min(1, nx));
    this.pointerY = Math.max(-1, Math.min(1, ny));
    this.pointerActive = active;
  }

  handleTap(x, y) {
    for (let index = LAYER_DEFS.length - 1; index >= 0; index--) {
      const { id, group } = LAYER_DEFS[index];
      if (!this.layerScreenCenters.has(id)) continue;
      const hit = this.engine.hitTest(id, x, y);
      if (!hit) continue;
      this.toggleTapExpression();
      const layer = this.manifest.layers[id];
      const sourceX = layer.x0 + hit.u * layer.w;
      const sourceY = layer.y0 + hit.v * layer.h;
      if (group === "hair" && sourceY < 195) {
        this.physics.triggerHeadPat();
        this.reactionType = "pat";
        this.reactionTimer = 0.95;
        this.sparkleBurst = 1;
        return "摸摸头！";
      }
      if (group === "face") {
        this.physics.triggerCheekPoke(sourceX < 315 ? -1 : 1);
        this.reactionType = "poke";
        this.reactionTimer = 0.65;
        return "戳脸颊！";
      }
      if (id === "ribbon") {
        this.physics.triggerRibbonBoop();
        this.reactionType = "ribbon";
        this.reactionTimer = 0.55;
        return "领结弹了一下！";
      }
      if (id === "bag") {
        this.physics.triggerBagTap();
        return "书包晃起来了！";
      }
      return null;
    }
    return null;
  }

  update(dt) {
    this.time += dt;
    this.sparkleBurst = Math.max(0, this.sparkleBurst - dt * 1.4);

    const exp = EXPRESSIONS[this.activeExpression] || EXPRESSIONS.smug;

    this.target.breath = this.options.breathing ? 0.5 + 0.5 * Math.sin(this.time * 2.1) : 0.5;

    const follow = this.options.followMouse;
    const tracking = follow && this.pointerActive;
    const mx = tracking ? this.pointerX : 0;
    const my = tracking ? this.pointerY : 0;
    const idleX = follow ? Math.sin(this.time * 0.72) * (tracking ? 0.7 : 2.4) : 0;
    const idleY = follow ? Math.sin(this.time * 0.55 + 0.8) * (tracking ? 0.5 : 1.5) : 0;
    const idleZ = follow ? Math.sin(this.time * 0.62 + 1.5) * (tracking ? 0.4 : 1.4) : 0;

    if (!this.manualOverrides.has("angleX")) this.target.angleX = mx * 24 + idleX;
    if (!this.manualOverrides.has("angleY")) this.target.angleY = -my * 20 + exp.headBiasY + idleY;
    if (!this.manualOverrides.has("angleZ")) this.target.angleZ = mx * 8 + mx * my * 3 + exp.headBiasZ + idleZ;
    if (!this.manualOverrides.has("bodyX")) this.target.bodyX = mx * 6.2 + idleX * 0.22;

    // 3. Auto blink / happy squint
    if (this.options.autoBlink) {
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.blinkPhase = 0.001;
        this.blinkTimer = 2.8 + Math.random() * 3.2;
      }
      if (this.blinkPhase > 0) {
        this.blinkPhase += dt * 15;
        if (this.blinkPhase >= Math.PI) {
          this.blinkPhase = 0;
          this.params.eyeBlink = 0;
        } else {
          this.params.eyeBlink = Math.sin(this.blinkPhase);
        }
      }
    } else {
      this.blinkPhase = 0;
      this.params.eyeBlink *= Math.exp(-dt * 18);
    }

    // 4. Talk / Mic Lip-Sync
    let mouthTarget = this.target.mouthOpen;
    let talkNod = 0;
    let talkBrow = 0;
    if (this.options.micLipSync && !this.manualOverrides.has("mouthOpen")) {
      mouthTarget = Math.min(1.25, this.micLevel * 1.45);
    } else if (this.options.talkMode && !this.manualOverrides.has("mouthOpen")) {
      const phrase = Math.sin(this.time * 1.4) > -0.6 ? 1.0 : 0.06;
      const syl =
        0.55 +
        0.38 * Math.sin(this.time * 11.5) +
        0.24 * Math.sin(this.time * 17.8 + 1.1) +
        0.14 * Math.cos(this.time * 6.4);
      mouthTarget = Math.max(0.0, Math.min(1.2, syl * phrase));
      if (!this.manualOverrides.has("angleY")) {
        talkNod = Math.sin(this.time * 5.6) * 2 * phrase;
      }
      if (!this.manualOverrides.has("browY")) {
        talkBrow = Math.max(0, Math.sin(this.time * 4.2)) * 0.3 * phrase;
      }
    }

    // 5. Touch reaction overlays
    let reactEyeSmile = 0;
    let reactBrowY = 0;
    let reactMouthBonus = 0;
    if (this.reactionTimer > 0) {
      this.reactionTimer = Math.max(0, this.reactionTimer - dt);
      const env = Math.sin(Math.min(1, this.reactionTimer / 0.65) * Math.PI * 0.5);
      if (this.reactionType === "pat") {
        reactEyeSmile = 0.95 * env;
        reactBrowY = 0.42 * env;
        reactMouthBonus = 0.2 * env;
      } else if (this.reactionType === "poke") {
        reactEyeSmile = 0.55 * env;
        reactBrowY = -0.3 * env;
        reactMouthBonus = -0.45 * env;
      } else if (this.reactionType === "ribbon") {
        reactEyeSmile = 0.38 * env;
      }
    }

    // 6. Smooth interpolation
    const smooth = 1 - Math.exp(-dt * 11.5);
    const fastSmooth = 1 - Math.exp(-dt * 20.0);
    const angleX = this.dragPose?.angleX ?? this.target.angleX;
    const angleY = this.dragPose?.angleY ?? Math.max(-30, Math.min(30, this.target.angleY + talkNod));
    const bodyX = this.dragPose?.bodyX ?? this.target.bodyX;
    const bodyZ = bodyX * 0.5 + (follow ? Math.sin(this.time * 0.85) * 0.65 : 0);
    this.params.angleX += (angleX - this.params.angleX) * smooth;
    this.params.angleY += (angleY - this.params.angleY) * smooth;
    this.params.angleZ += (this.target.angleZ - this.params.angleZ) * smooth;
    this.params.bodyX += (bodyX - this.params.bodyX) * (1 - Math.exp(-dt * 8.5));
    this.params.bodyZ += (bodyZ - this.params.bodyZ) * (1 - Math.exp(-dt * 8.5));
    this.params.breath += (this.target.breath - this.params.breath) * smooth;
    this.params.eyeSmile += (Math.max(-1, Math.min(1, this.target.eyeSmile + reactEyeSmile)) - this.params.eyeSmile) * fastSmooth;
    this.params.browY += (Math.max(-1, Math.min(1, this.target.browY + talkBrow + reactBrowY)) - this.params.browY) * fastSmooth;
    this.params.browTilt += (this.target.browTilt - this.params.browTilt) * smooth;
    this.params.mouthOpen += (Math.max(0, Math.min(1.25, mouthTarget + reactMouthBonus)) - this.params.mouthOpen) * fastSmooth;
    this.params.mouthForm += (this.target.mouthForm - this.params.mouthForm) * smooth;
    this.params.wind += (this.target.wind - this.params.wind) * smooth;
    this.params.explode += (this.target.explode - this.params.explode) * (1 - Math.exp(-dt * 9.0));

    // 7. Spring-pendulum physics
    this.phys = this.physics.update(this.params, dt, this.options.physicsEnabled);
  }

  render() {
    this.engine.beginFrame();
    this.layerScreenCenters.clear();
    const p = this.params;
    const ph = this.phys;

    const nx = p.angleX / 30;
    const ny = p.angleY / 30;
    const bx = p.bodyX / 10;
    const bz = p.bodyZ / 10;
    const br = p.breath - 0.5;
    const ex = p.explode;

    const explodeZoom = 1.0 - ex * 0.36;
    const worldCenterX = WORLD_W * 0.5;
    const worldCenterY = WORLD_H * 0.52;

    // Exact pivots anchored to Image 1 + (OX, OY)
    const bodyPivotX = 295 + OX;
    const bodyPivotY = 1005 + OY;
    const bodyShiftX = bx * 18;
    const bodyShiftY = -br * 6.0 + ph.armBounce * 1.8;
    const bodyRot = (bz * 3.4 + bx * 1.4) * (Math.PI / 180);

    // One upper-body deformation carries the collar, sleeves and tie together.
    const toBodySpace = (x, y) => {
      const height = y - OY;
      const upper = Math.max(0, Math.min(1, (760 - height) / 370));
      const chest = Math.exp(-((height - 548) ** 2) / (112 ** 2));
      const neck = Math.max(0, Math.min(1, (455 - height) / 63));
      const dx = bx * 3 * upper + nx * 3 * neck + (x - 310 - OX) * br * 0.013 * chest;
      const [rx, ry] = rot2D(x + dx, y - br * 3 * upper, bodyPivotX, bodyPivotY, bodyRot);
      return [rx + bodyShiftX, ry + bodyShiftY];
    };

    // Head pivots cleanly on top of Konata's exact short neck (325, 392)
    const neckJointX = 325 + OX;
    const neckJointY = 392 + OY;
    const [headPivotX, neckY] = toBodySpace(neckJointX, neckJointY);
    const headPivotY = neckY - ph.headSquash * 5;
    const headRot = bodyRot + (p.angleZ * 0.48 + ph.cheekBounce * 2.4) * (Math.PI / 180);
    const headCos = Math.cos(headRot);
    const headSin = Math.sin(headRot);

    const headCenterX = 312 + OX;
    const headCenterY = 262 + OY;

    const applyExplode = (wx, wy, z) => {
      let x = wx;
      let y = wy;
      if (ex > 0.0005) {
        x += z * 50 * ex;
        y -= z * 14 * ex;
        x = worldCenterX + (x - worldCenterX) * explodeZoom;
        y = worldCenterY + (y - worldCenterY) * explodeZoom;
      }
      return [x, y];
    };

    // Cohesive 2.5D spherical head transform (keeps bangs, cheeks, eyes, mouth tightly locked together!)
    const toHeadSpace = (lx, ly, parallax, sphereStrength = 1.0) => {
      const relX = lx - headCenterX;
      const relY = ly - headCenterY;

      const hemi = Math.max(-1.4, Math.min(1.4, relX / 155));
      const scaleX = 1.0 - Math.abs(nx) * 0.055 * sphereStrength - nx * hemi * 0.048 * sphereStrength;
      const scaleY = 1.0 - Math.abs(ny) * 0.04 * sphereStrength;

      const sqX = 1.0 - ph.headSquash * 0.055;
      const sqY = 1.0 + ph.headSquash * 0.075;

      // Subtle, realistic 2.5D depth parallax (never separates face features out of head bounds!)
      const neckWeight = Math.max(0, Math.min(1, (neckJointY - ly) / 105));
      const parX = (nx * (5 + 6 * parallax) + ph.cheekBounce * 2 * Math.max(0, parallax)) * neckWeight;
      const parY = -ny * (3 + 4 * parallax) * neckWeight;
      const cylY = -Math.abs(nx) * (1.0 - Math.min(1, hemi * hemi)) * 3.8 * ny * sphereStrength;
      const perspX = relX * (1.0 + ny * (relY / 270) * 0.05 * sphereStrength);

      const sx = headCenterX + perspX * scaleX * sqX + parX;
      const sy = headCenterY + relY * scaleY * sqY + parY + cylY;

      const dx = sx - neckJointX;
      const dy = sy - neckJointY;
      return [headPivotX + dx * headCos - dy * headSin, headPivotY + dx * headSin + dy * headCos];
    };

    // 1. Back-plane sparkles
    if (this.options.showSparkles) {
      this._renderSparkles("back", nx, ny, bx, applyExplode);
    }

    // 2. Render all 20 pixel-faithful ArtMeshes in exact painter's order
    for (const def of LAYER_DEFS) {
      if (!this.visibility.get(def.id)) continue;
      const meta = this.manifest.layers[def.id];
      if (!meta) continue;

      let opacity = 1.0;
      if (def.id === "mouth_open") {
        opacity = Math.max(0, Math.min(1, (p.mouthOpen - 0.04) / 0.14));
        if (opacity <= 0.005) continue;
      }

      const cx = meta.cx + OX;
      const cy = meta.cy + OY;
      const w = meta.w;
      const h = meta.h;

      const deformer = this._makeLayerDeformer(
        def, cx, cy, w, h, p, ph, nx, ny, bx, br, toBodySpace, toHeadSpace, applyExplode
      );

      const centerOut = [0, 0];
      deformer(0.5, 0.5, centerOut);
      this.layerScreenCenters.set(def.id, { x: centerOut[0], y: centerOut[1], label: def.label, z: def.z });

      this.engine.drawMesh(def.id, def.id, deformer, {
        opacity,
        wireframe: this.options.wireframe,
        wireColor: def.wireColor,
      });
    }

    // 3. Front-plane sparkles
    if (this.options.showSparkles) {
      this._renderSparkles("front", nx, ny, bx, applyExplode);
    }
  }

  _makeLayerDeformer(def, cx, cy, w, h, p, ph, nx, ny, bx, br, toBodySpace, toHeadSpace, applyExplode) {
    const { id, z, parallax } = def;
    const t = ph.time;
    const physicsOn = this.options.physicsEnabled ? 1 : 0;

    const uvToLocal = (u, v) => [cx + (u - 0.5) * w, cy + (v - 0.5) * h];

    const armPose = (x, y, left) => {
      const direction = left ? -1 : 1;
      const angle = (direction * br * 1.4 + bx * 1.2 + direction * ph.armBounce * 2.2) * Math.PI / 180;
      return rot2D(x, y, (left ? 181 : 429) + OX, (left ? 493 : 460) + OY, angle);
    };

    switch (id) {
      case "back_hair":
        return (u, v, out) => {
          let [lx, ly] = uvToLocal(u, v);
          // Upper back hair stays locked behind crown; lower locks wave smoothly with 2-segment physics!
          const midW = Math.pow(Math.max(0, (v - 0.18) / 0.82), 1.6);
          const tipW = Math.pow(Math.max(0, (v - 0.48) / 0.52), 1.85);
          const ripple = physicsOn * Math.sin(u * 7.0 + t * 2.3 + v * 2.8) * (2.6 + Math.abs(p.wind) * 8.0) * tipW;
          const swayX = ph.backHairMid * 28.0 * midW + ph.backHairTip * 28.0 * tipW + ripple;
          lx += swayX + nx * (u - 0.5) * 14.0 * (1.0 - v * 0.35);
          ly -= Math.abs(swayX) * 0.06 * midW;

          const headBlend = Math.max(0, 1.0 - Math.pow(v, 1.35) * 0.72);
          const [hx, hy] = toHeadSpace(lx, ly, parallax, 0.45);
          const [bxp, byp] = toBodySpace(lx - nx * 12, ly + ny * 6);
          const [fx, fy] = applyExplode(
            hx * headBlend + bxp * (1 - headBlend),
            hy * headBlend + byp * (1 - headBlend),
            z
          );
          out[0] = fx;
          out[1] = fy;
        };

      case "leg_standing":
        return (u, v, out) => {
          const [x, y] = uvToLocal(u, v);
          const [wx, wy] = toBodySpace(x, y);
          // Follow the hip above the hem, then ease into a fixed shoe at the ankle.
          const t = Math.max(0, Math.min(1, (y - OY - 1048) / 236));
          const plant = t * t * (3 - 2 * t);
          [out[0], out[1]] = applyExplode(wx + (x - wx) * plant, wy + (y - wy) * plant, z);
        };

      case "leg_lifted":
        return (u, v, out) => {
          const [x, y] = uvToLocal(u, v);
          const angle = (bx * 2.5 + br * 1.4 + ph.skirt * 1.6) * Math.PI / 180;
          const [rx, ry] = rot2D(x, y, 232 + OX, 964 + OY, angle);
          const [wx, wy] = toBodySpace(rx, ry);
          [out[0], out[1]] = applyExplode(wx, wy, z);
        };

      case "bag": {
        const gripX = 146 + OX;
        const gripY = 812 + OY;
        const [handX, handY] = armPose(gripX, gripY, true);
        return (u, v, out) => {
          const [lx, ly] = uvToLocal(u, v);
          const [rx, ry] = rot2D(lx, ly, gripX, gripY, ph.bag * 0.13);
          const [wx, wy] = toBodySpace(rx + handX - gripX, ry + handY - gripY);
          [out[0], out[1]] = applyExplode(wx, wy, z);
        };
      }

      case "skirt":
        return (u, v, out) => {
          let [lx, ly] = uvToLocal(u, v);
          const hemW = Math.pow(v, 1.55);
          lx += ph.skirt * 18.0 * hemW + physicsOn * Math.sin(u * 6.0 + t * 2.1) * (1.2 + Math.abs(p.wind) * 3.8) * hemW;
          lx += bx * 2.5 * hemW;
          const [wx, wy] = toBodySpace(lx, ly);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "arm_left":
      case "arm_right": {
        const left = id === "arm_left";
        return (u, v, out) => {
          const [lx, ly] = uvToLocal(u, v);
          const [rx, ry] = armPose(lx, ly, left);
          const [wx, wy] = toBodySpace(rx, ry);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };
      }

      case "torso_lining":
      case "torso":
        return (u, v, out) => {
          const [lx, ly] = uvToLocal(u, v);
          const [wx, wy] = toBodySpace(lx, ly);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "ribbon":
        return (u, v, out) => {
          let [lx, ly] = uvToLocal(u, v);
          const tailW = Math.pow(Math.max(0, (v - 0.14) / 0.86), 1.45);
          const wingW = Math.abs(u - 0.5) * 2.0;
          lx += ph.ribbonX * 13.0 * tailW;
          ly += ph.ribbonY * 9.0 * tailW;
          ly += physicsOn * Math.sin(t * 3.1 + u * 4.0) * 1.3 * wingW * tailW * (0.35 + Math.abs(p.wind));
          const [wx, wy] = toBodySpace(lx, ly);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "head":
        return (u, v, out) => {
          let [lx, ly] = uvToLocal(u, v);
          const cheekZone = Math.exp(-Math.pow((v - 0.68) / 0.22, 2)) * Math.abs(u - 0.5) * 2.0;
          lx += Math.sign(u - 0.5) * p.eyeSmile * 2.5 * cheekZone;
          ly -= p.eyeSmile * 1.8 * cheekZone;
          const [wx, wy] = toHeadSpace(lx, ly, parallax, 0.95);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "eye_left":
      case "eye_right":
        return (u, v, out) => {
          let ox = (u - 0.5) * w;
          let oy = (v - 0.5) * h;

          const squash = 1.0 - p.eyeBlink * 0.79;
          const widen = 1.0 + p.eyeBlink * 0.06 + Math.max(0, p.eyeSmile) * 0.06;
          ox *= widen;
          oy = (oy - h * 0.12) * squash + h * 0.12;

          // Happy smile arch turns smug '- -' eyes into adorable '^ ^' curves!
          const arch = 1.0 - Math.pow((u - 0.5) * 2.0, 2);
          oy -= p.eyeSmile * 11.5 * arch + p.eyeSmile * 3.0;

          const [wx, wy] = toHeadSpace(cx + ox, cy + oy, parallax, 1.0);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "mouth_open":
        return (u, v, out) => {
          // Anchor cleanly to top of cavity (vAnchor = 0.06) right under mouth_lip!
          // At mouthOpen = 1.0, renders 1:1 original; at 0.0, tucks completely under ':3' lip!
          const vAnchor = 0.06;
          const openScale = Math.max(0.02, p.mouthOpen);
          const widthScale = 1 + (p.mouthOpen - 1) * 0.05 + p.mouthForm * 0.07;
          const ox = (u - 0.5) * w * widthScale;
          const edge = ((u - 0.5) * 2) ** 2;
          const oy = ((v - vAnchor) * openScale + vAnchor - 0.5) * h - p.mouthForm * 4.8 * edge - (p.mouthOpen - 1) * 1.5;
          const [wx, wy] = toHeadSpace(cx + ox, cy + oy, parallax, 1.0);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "mouth_lip":
        return (u, v, out) => {
          const widthScale = 1.0 + (p.mouthOpen - 1.0) * 0.05 + p.mouthForm * 0.07;
          let ox = (u - 0.5) * w * widthScale;
          let oy = (v - 0.5) * h;
          const edge = Math.pow((u - 0.5) * 2.0, 2);
          oy -= p.mouthForm * 4.8 * edge;
          oy -= (p.mouthOpen - 1.0) * 1.5;
          const [wx, wy] = toHeadSpace(cx + ox, cy + oy, parallax, 1.0);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "brow_left":
      case "brow_right": {
        const side = id === "brow_left" ? -1 : 1;
        return (u, v, out) => {
          const [lx0, ly0] = uvToLocal(u, v);
          const [rx, ry] = rot2D(lx0, ly0, cx, cy, side * p.browTilt * 0.22);
          const dy = -p.browY * 13.0 - p.eyeBlink * 2.2;
          const [wx, wy] = toHeadSpace(rx, ry + dy, parallax, 1.0);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };
      }

      case "side_lock_left":
      case "side_lock_right": {
        const isLeft = id === "side_lock_left";
        const springVal = isLeft ? ph.sideLockL : ph.sideLockR;
        return (u, v, out) => {
          let [lx, ly] = uvToLocal(u, v);
          // Root at temple (v=0..0.14) stays seamlessly locked to front_hair; lower tip swings freely!
          const swingW = Math.pow(Math.max(0, (v - 0.08) / 0.92), 1.65);
          const breeze = physicsOn * Math.sin(t * 2.6 + (isLeft ? 0 : 1.3) + v * 2.5) * (1.6 + Math.abs(p.wind) * 6.5) * swingW;
          const dx = springVal * 24.0 * swingW + breeze;
          lx += dx;
          ly -= Math.abs(dx) * 0.08 * swingW;
          const [wx, wy] = toHeadSpace(lx, ly, 0.95, 0.9);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };
      }

      case "ahoge":
        return (u, v, out) => {
          const [lx, ly] = uvToLocal(u, v);
          const rootX = 440 + OX;
          const rootY = 42 + OY;
          const tipFlex = Math.pow(1.0 - v, 1.35);
          const bendRad = ph.ahoge * 0.18 * tipFlex;
          const [rx, ry] = rot2D(lx, ly, rootX, rootY, bendRad);
          const [wx, wy] = toHeadSpace(rx, ry, 0.95, 0.9);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      case "front_hair":
        return (u, v, out) => {
          let [lx, ly] = uvToLocal(u, v);
          // Sweeping outer left bangs & lower tips flutter softly while crown stays anchored!
          const tipW = Math.pow(Math.max(0, (v - 0.25) / 0.75), 1.45);
          const outerLeft = Math.max(0, (0.36 - u) / 0.36);
          const sway =
            ph.frontHairSway * (10.0 * tipW + 14.0 * outerLeft * tipW) +
            physicsOn * Math.sin(t * 2.6 + u * 5.5 + v * 2.0) * (1.4 + Math.abs(p.wind) * 5.5) * tipW;
          lx += sway;
          ly -= Math.abs(sway) * 0.05 * tipW;
          const [wx, wy] = toHeadSpace(lx, ly, 0.95, 0.9);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };

      default:
        return (u, v, out) => {
          const [lx, ly] = uvToLocal(u, v);
          const [wx, wy] = toHeadSpace(lx, ly, parallax, 1.0);
          const [fx, fy] = applyExplode(wx, wy, z);
          out[0] = fx;
          out[1] = fy;
        };
    }
  }

  _renderSparkles(plane, nx, ny, bx, applyExplode) {
    const t = this.time;
    for (const sp of this.sparkles) {
      if (sp.plane !== plane) continue;
      const burstScale = 1.0 + this.sparkleBurst * 0.32;
      const pulse = 0.90 + 0.14 * Math.sin(t * sp.speed * 2.1 + sp.phase);
      const w = sp.w * pulse * burstScale;
      const h = sp.h * pulse * burstScale;

      const bobX = Math.sin(t * sp.speed * 0.85 + sp.phase) * 7.0 + this.params.wind * 20.0;
      const bobY = Math.cos(t * sp.speed * 1.15 + sp.phase) * 10.0 - this.sparkleBurst * 15.0;
      const parX = nx * 18.0 * sp.depth + bx * 10.0 * sp.depth;
      const parY = -ny * 12.0 * sp.depth;
      const cx = sp.x + bobX + parX;
      const cy = sp.y + bobY + parY;
      const rot = Math.sin(t * sp.speed + sp.phase) * 0.25 + t * sp.spin;
      const c = Math.cos(rot);
      const s = Math.sin(rot);
      const opacity = 0.80 + 0.20 * Math.sin(t * sp.speed * 2.4 + sp.phase);
      const zExplode = plane === "back" ? -5.0 : 4.8;

      this.engine.drawMesh(
        "sparkle_quad",
        sp.texKey,
        (u, v, out) => {
          const ox = (u - 0.5) * w;
          const oy = (v - 0.5) * h;
          const [fx, fy] = applyExplode(cx + ox * c - oy * s, cy + ox * s + oy * c, zExplode);
          out[0] = fx;
          out[1] = fy;
        },
        { opacity, wireframe: false }
      );
    }
  }
}
