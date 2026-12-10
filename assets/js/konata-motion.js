(() => {
    const root = document.documentElement;
    const buttons = document.querySelectorAll("[data-konata-toggle]");
    const hero = document.querySelector(".konata-home");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const preferenceKey = "koala-konata-motion";
    let wantsMotion = true;

    try {
        wantsMotion = localStorage.getItem(preferenceKey) !== "off";
    } catch {
        // The decoration can still be controlled when storage is unavailable.
    }

    function updateMotion() {
        const enabled = wantsMotion && !reduce.matches;
        root.dataset.konataMotion = enabled ? "on" : "off";
        for (const button of buttons) {
            button.hidden = reduce.matches;
            button.setAttribute("aria-pressed", String(enabled));
        }
    }

    for (const button of buttons) {
        button.addEventListener("click", () => {
            wantsMotion = !wantsMotion;
            try {
                localStorage.setItem(preferenceKey, wantsMotion ? "on" : "off");
            } catch {}
            updateMotion();
        });
    }

    reduce.addEventListener("change", updateMotion);
    updateMotion();

    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
        root.dataset.konataScrolled = String(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);

    hero.addEventListener("pointermove", event => {
        if (event.pointerType !== "mouse" || root.dataset.konataMotion !== "on") return;
        const bounds = hero.getBoundingClientRect();
        hero.style.setProperty("--konata-x", ((event.clientX - bounds.left) / bounds.width - .5) * 12 + "px");
        hero.style.setProperty("--konata-y", ((event.clientY - bounds.top) / bounds.height - .5) * 9 + "px");
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
        hero.style.removeProperty("--konata-x");
        hero.style.removeProperty("--konata-y");
    });
})();
