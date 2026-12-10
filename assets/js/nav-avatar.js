(() => {
    const icon = document.querySelector('.header-nav .logo > a[accesskey="h"] > img');
    if (!icon) return;

    const pack = document.currentScript.dataset.pack;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const avatar = document.createElement("bot-avatar");
    avatar.setAttribute("aria-hidden", "true");
    avatar.setAttribute("track", "page");
    avatar.setAttribute("pack", pack);
    avatar.addEventListener("load", () => avatar.classList.add("ready"));

    function update() {
        if (reduce.matches) {
            avatar.remove();
        } else {
            icon.before(avatar);
        }
    }

    reduce.addEventListener("change", update);
    update();
})();
