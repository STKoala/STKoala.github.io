import { WebGLMeshEngine } from "./mesh-engine.js";
import { KonataPhysics } from "./physics.js";
import { KonataRig, WORLD_W, WORLD_H } from "./rig.js";

function mountMascot(host) {
    const button = host.querySelector("button");
    const canvas = button.querySelector("canvas");
    const poster = host.querySelector("img");
    const base = new URL(host.dataset.assets, document.baseURI);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let rig, engine, loading, frame = 0, lastTime = 0;
    let visible = false;
    let failed = false;

    const placementKey = "konata-mascot-position-v1";
    let placement;
    let drag;
    let suppressClick = false;

    function room() {
        const { width, height } = host.getBoundingClientRect();
        return {
            x: Math.max(0, document.documentElement.clientWidth - width),
            y: Math.max(0, document.documentElement.clientHeight - height),
        };
    }

    function place(x, y) {
        host.dataset.moved = "";
        host.style.inset = `${y}px auto auto ${x}px`;
    }

    function restorePlacement() {
        if (!placement || drag) return;
        const limit = room();
        place(placement.x * limit.x, placement.y * limit.y);
    }

    try {
        const saved = JSON.parse(sessionStorage.getItem(placementKey));
        if (saved && [saved.x, saved.y].every(n => Number.isFinite(n) && n >= 0 && n <= 1)) {
            placement = saved;
        }
    } catch { /* Storage is optional. */ }
    restorePlacement();
    window.addEventListener("resize", restorePlacement);

    host.addEventListener("pointerdown", event => {
        if (event.button !== 0 || !event.isPrimary || drag) return;
        const rect = host.getBoundingClientRect();
        drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY,
            offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
        suppressClick = false;
        // Capture on the button so a stationary tap still receives its native click.
        (event.target.closest("button") || host).setPointerCapture(event.pointerId);
    });

    host.addEventListener("pointermove", event => {
        if (!drag || drag.id !== event.pointerId) return;
        if (!suppressClick && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 7) return;
        suppressClick = true;
        host.dataset.dragging = "";
        const limit = room();
        const x = Math.max(0, Math.min(limit.x, event.clientX - drag.offsetX));
        const y = Math.max(0, Math.min(limit.y, event.clientY - drag.offsetY));
        place(x, y);
        placement = { x: limit.x ? x / limit.x : 0, y: limit.y ? y / limit.y : 0 };
    });

    function endDrag(event) {
        if (!drag || drag.id !== event.pointerId) return;
        drag = null;
        delete host.dataset.dragging;
        if (suppressClick) {
            restorePlacement();
            try { sessionStorage.setItem(placementKey, JSON.stringify(placement)); } catch { /* Optional. */ }
        }
    }
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
        host.addEventListener(type, endDrag);
    }

    function resize() {
        restorePlacement();
        if (!engine) return;
        const { width, height } = host.getBoundingClientRect();
        engine.resize(width, height, Math.min(window.devicePixelRatio || 1, 2));
    }

    async function load() {
        engine = new WebGLMeshEngine(canvas, WORLD_W, WORLD_H);
        const response = await fetch(new URL("assets/manifest.json?v=10", base));
        if (!response.ok) throw Error("Could not load mascot manifest");
        const manifest = await response.json();
        const textures = [
            ...Object.entries(manifest.layers),
            ...manifest.sparkles.map((layer, index) => ["sparkle_" + index, layer]),
        ];
        await Promise.all(textures.map(async ([id, info]) => {
            const image = new Image();
            image.src = new URL(info.file + "?v=10", base);
            await image.decode();
            engine.uploadTexture(id, image);
        }));
        rig = new KonataRig(engine, new KonataPhysics(), manifest);
        resize();
    }

    function animate(now) {
        const elapsed = now - lastTime;
        if (!lastTime || elapsed >= 1000 / 30 - 1) {
            rig.update(lastTime ? Math.min(elapsed / 1000, 0.05) : 1 / 30);
            rig.render();
            lastTime = now;
            button.hidden = false;
            poster.hidden = true;
        }
        frame = requestAnimationFrame(animate);
    }

    function sync() {
        cancelAnimationFrame(frame);
        lastTime = 0;
        if (failed || reduced.matches) {
            button.hidden = true;
            poster.hidden = false;
            return;
        }
        if (!visible || document.hidden) return;
        if (!loading) {
            loading = load().then(sync).catch(() => {
                failed = true;
                sync();
            });
        } else if (rig) {
            frame = requestAnimationFrame(animate);
        }
    }

    new ResizeObserver(resize).observe(host);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    }).observe(host);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    canvas.addEventListener("webglcontextlost", () => {
        failed = true;
        sync();
    });

    document.addEventListener("pointermove", (event) => {
        if (!rig || !visible || reduced.matches || event.pointerType === "touch") return;
        const rect = host.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / (innerWidth * 0.48);
        const y = (event.clientY - rect.top - rect.height * 0.28) / (innerHeight * 0.5);
        rig.setPointer(x, y, true);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => rig?.setPointer(0, 0, false));
    button.addEventListener("click", (event) => {
        if (!rig || (suppressClick && event.detail !== 0)) return;
        if (event.detail === 0) {
            rig.toggleTapExpression();
        } else {
            const rect = canvas.getBoundingClientRect();
            rig.handleTap((event.clientX - rect.left) * canvas.width / rect.width,
                          (event.clientY - rect.top) * canvas.height / rect.height);
        }
        button.setAttribute("aria-pressed", rig.activeExpression === "catSmile");
    });
}

const host = document.querySelector(".konata-mascot");
if (host) mountMascot(host);
