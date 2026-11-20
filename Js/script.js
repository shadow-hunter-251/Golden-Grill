(function () {
    "use strict";

    function initNav() {
        const header = document.querySelector(".header");
        const toggle = document.getElementById("menuToggle");
        const links = document.getElementById("navLinks");
        if (!header || !toggle || !links) return;

        const icon = toggle.querySelector("i");
        function setMenu(open) {
            links.classList.toggle("active", open);
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
            document.body.classList.toggle("menu-open", open);
            if (icon) icon.className = open ? "fas fa-xmark" : "fas fa-bars";
        }
        toggle.addEventListener("click", function () { setMenu(!links.classList.contains("active")); });
        links.querySelectorAll("a").forEach(function (link) {
            const target = link.getAttribute("href");
            const current = location.pathname.split("/").pop() || "index.html";
            link.classList.toggle("active", target === current);
            link.addEventListener("click", function () { setMenu(false); });
        });
        document.addEventListener("keydown", function (event) { if (event.key === "Escape") setMenu(false); });
        document.addEventListener("click", function (event) { if (!header.contains(event.target)) setMenu(false); });
        window.addEventListener("resize", function () { if (window.innerWidth > 768) setMenu(false); });
        function onScroll() { header.classList.toggle("scrolled", window.scrollY > 20); }
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initNav);
    else initNav();
})();
