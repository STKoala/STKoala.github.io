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
            { start: .54, x: 0, width: Math.round(width * .38), moveFromLeft: true, phase: 0, reach: 18 },
            { start: .32, x: rightEdge, width: width - rightEdge, moveFromLeft: false, phase: 1.3, reach: 13 },
        ];
        // Trace the transparent gap below the free curl (in the 540 px sprite).
        // Its root and the spikes on the crown stay painted on the head.
        const curl = document.createElement("canvas");
        curl.width = 100;
        curl.height = 84;
        const curlContext = curl.getContext("2d");
        if (!curlContext) return null;
        const curlX = 322;
        const pivotY = 16;
        const freeCurl = new Path2D();
        freeCurl.moveTo(0, 0);
        for (const [x, y] of [[100, 0], [100, 82], [86, 68], [70, 46], [54, 35], [28, 28], [0, 27]]) {
            freeCurl.lineTo(x, y);
        }
        freeCurl.closePath();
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

            // A small rotation around the attached end preserves the drawn curve.
            context.save();
            context.translate(curlX, pivotY);
            context.rotate(Math.sin(seconds * 2 * Math.PI / 4.4 - .3) * .014);
            context.drawImage(curl, 0, -pivotY);
            context.restore();

            for (const edge of edges) {
                const start = Math.round(height * edge.start);
                for (let y = start; y < height; y += band) {
                    const progress = (y - start) / (height - start);
                    const strength = Math.min(1, progress * 2.3);
                    const phase = seconds * 2.1 - progress * 4 + edge.phase;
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
            curlContext.clip(freeCurl);
            curlContext.drawImage(sprite, -curlX, 0);
            spriteContext.save();
            spriteContext.translate(curlX, 0);
            spriteContext.clip(freeCurl);
            // One pixel of overlap keeps the joint closed at either extreme.
            spriteContext.clearRect(1, 0, curl.width, curl.height);
            spriteContext.restore();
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
