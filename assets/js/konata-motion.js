(() => {
    const root = document.documentElement;
    const toggle = document.querySelector("[data-konata-toggle]");
    const hero = document.querySelector(".konata-home");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const preferenceKey = "koala-konata-motion";
    const hair = hero && prepareHairAnimation(hero.querySelector(".konata-hero"));
    let wantsMotion = true;

    try {
        wantsMotion = localStorage.getItem(preferenceKey) !== "off";
    } catch {
        // The decoration can still be controlled when storage is unavailable.
    }

    function updateMotion() {
        const enabled = wantsMotion && !reduce.matches;
        root.dataset.konataMotion = enabled ? "on" : "off";
        if (toggle) {
            toggle.hidden = reduce.matches;
            toggle.setAttribute("aria-pressed", String(enabled));
        }
        hair?.sync();
    }

    toggle?.addEventListener("click", () => {
        wantsMotion = !wantsMotion;
        try {
            localStorage.setItem(preferenceKey, wantsMotion ? "on" : "off");
        } catch {}
        updateMotion();
    });

    reduce.addEventListener("change", updateMotion);
    updateMotion();

    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
        root.dataset.konataScrolled = String(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
        hair?.setVisible(entry.isIntersecting);
    });
    observer.observe(hero);

    function prepareHairAnimation(artwork) {
        const image = artwork.querySelector("img");
        const canvas = artwork.querySelector("canvas");
        const context = canvas.getContext("2d");
        const sprite = document.createElement("canvas");
        const spriteContext = sprite.getContext("2d");
        if (!context || !spriteContext) return null;

        const width = 540;
        let height;

        // These boundaries match the exposed hair on each side of the original sprite.
        // Stretch only the outer strips, pinning their inner edges to the still image.
        const edges = [
            { start: .58, x: 0, width: Math.round(width * .38), direction: 1, phase: 0 },
            { start: .36, x: Math.round(width * .88), width: width - Math.round(width * .88), direction: -1, phase: 1.4 },
        ];
        const band = 2;
        const frameInterval = 1000 / 24;
        let ready = false;
        let visible = false;
        let frame = 0;
        let lastDraw = -Infinity;

        function paint(time) {
            const seconds = time / 1000;
            context.clearRect(0, 0, width, height);
            context.drawImage(sprite, 0, 0);
            for (const edge of edges) {
                const start = Math.round(height * edge.start);
                for (let y = start; y < height; y += band) {
                    const progress = (y - start) / (height - start);
                    const strength = Math.min(1, progress * 1.7);
                    const phase = seconds * 2.4 - progress * 7 + edge.phase;
                    const sway = (1 + Math.sin(phase)) / 2;
                    const shift = Math.round(sway * strength ** 1.3 * 21);
                    if (shift === 0) continue;

                    const rows = Math.min(band, height - y);
                    const x = edge.x + (edge.direction === 1 ? shift : 0);
                    context.clearRect(edge.x, y, edge.width, rows);
                    context.drawImage(sprite, edge.x, y, edge.width, rows, x, y, edge.width - shift, rows);
                }
            }
        }

        function animate(time) {
            if (time - lastDraw >= frameInterval) {
                paint(time);
                lastDraw = time;
            }
            frame = requestAnimationFrame(animate);
        }

        function sync() {
            const shouldPlay = ready && visible && !document.hidden && root.dataset.konataMotion === "on";
            if (shouldPlay && !frame) {
                paint(performance.now());
                canvas.hidden = false;
                image.hidden = true;
                frame = requestAnimationFrame(animate);
            } else if (!shouldPlay && frame) {
                cancelAnimationFrame(frame);
                frame = 0;
                canvas.hidden = true;
                image.hidden = false;
            }
        }

        image.decode().then(() => {
            height = Math.round(width * image.naturalHeight / image.naturalWidth);
            canvas.width = sprite.width = width;
            canvas.height = sprite.height = height;
            spriteContext.drawImage(image, 0, 0, width, height);
            ready = true;
            sync();
        }).catch(() => {});

        document.addEventListener("visibilitychange", sync);
        return {
            sync,
            setVisible(value) {
                visible = value;
                sync();
            },
        };
    }
})();
