(() => {
    const root = document.documentElement;
    const hero = document.querySelector(".konata-home .home-intro");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const hair = hero && prepareHairAnimation(hero.querySelector(".konata-hero"));

    function updateMotion() {
        root.dataset.konataMotion = reduce.matches ? "off" : "on";
        hair?.sync();
    }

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

        // The exposed hair starts beyond these edges of the face, sleeve, and skirt.
        // Each strip is pinned on its inner edge so a gust bends only the loose ends.
        const rightEdge = Math.round(width * .875);
        const edges = [
            { start: .54, x: 0, width: Math.round(width * .38), moveFromLeft: true, phase: 0, reach: 48 },
            { start: .32, x: rightEdge, width: width - rightEdge, moveFromLeft: false, phase: 1.3, reach: 36 },
        ];
        const tuftLeft = Math.round(width * .29);
        const tuftWidth = Math.round(width * .55);
        const tuftReach = 20;
        const band = 2;
        const frameInterval = 1000 / 30;
        let ready = false;
        let visible = false;
        let frame = 0;
        let lastDraw = -Infinity;

        function paint(time) {
            const seconds = time / 1000;
            context.clearRect(0, 0, width, height);
            context.drawImage(sprite, 0, 0);

            // The short curl has its own softer, faster movement above the hairline.
            const tuftHeight = Math.round(height * .09);
            for (let y = 0; y < tuftHeight; y += band) {
                const falloff = (1 - y / tuftHeight) ** 2;
                const shift = Math.round(Math.sin(seconds * 4 - y * .06) * falloff * tuftReach);
                if (shift === 0) continue;

                const rows = Math.min(band, tuftHeight - y);
                context.clearRect(tuftLeft - tuftReach, y, tuftWidth + 2 * tuftReach, rows);
                context.drawImage(sprite, tuftLeft, y, tuftWidth, rows, tuftLeft + shift, y, tuftWidth, rows);
            }

            for (const edge of edges) {
                const start = Math.round(height * edge.start);
                for (let y = start; y < height; y += band) {
                    const progress = (y - start) / (height - start);
                    const strength = Math.min(1, progress * 2.3);
                    const phase = seconds * 3.1 - progress * 6 + edge.phase;
                    const swell = .83 + .17 * Math.sin(seconds * 1.15 + edge.phase);
                    const sway = (1 + Math.sin(phase)) / 2;
                    const shift = Math.round(sway * swell * strength ** 1.3 * edge.reach);
                    if (shift === 0) continue;

                    const rows = Math.min(band, height - y);
                    const x = edge.x + (edge.moveFromLeft ? shift : 0);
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
