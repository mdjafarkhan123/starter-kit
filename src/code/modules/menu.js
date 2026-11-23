/**
 * menu.js
 * Mobile menu (a <dialog>) and the desktop Services and Areas dropdowns.
 * Loaded immediately — the toggles must work before any interaction.
 * Safe when the elements are absent.
 */

function initMobileDialog() {
    const toggler = document.querySelector(".header__menu-toggler");
    const dialog = document.getElementById("mobile-navigation");
    if (!toggler || !dialog || typeof dialog.showModal !== "function") return;

    const closeButton = dialog.querySelector(".mobile-menu__close");

    const open = () => {
        dialog.showModal();
        toggler.setAttribute("aria-expanded", "true");
    };
    const close = () => dialog.close();

    toggler.addEventListener("click", open);
    closeButton?.addEventListener("click", close);

    // Esc closes natively; keep the toggle state and focus in sync.
    dialog.addEventListener("close", () => {
        toggler.setAttribute("aria-expanded", "false");
        toggler.focus();
    });

    // Following a link (including same-page anchors) closes the menu.
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) return close(); // backdrop
        if (event.target.closest("a")) close();
    });

    // Leaving the mobile layout closes the menu.
    window.matchMedia("(min-width: 1200px)").addEventListener("change", (e) => {
        if (e.matches && dialog.open) close();
    });
}

function initDropdowns() {
    const toggles = [...document.querySelectorAll(".header__sub-toggle")];
    if (!toggles.length) return;

    const setOpen = (toggle, isOpen) => toggle.setAttribute("aria-expanded", String(isOpen));
    const isOpen = (toggle) => toggle.getAttribute("aria-expanded") === "true";

    toggles.forEach((toggle) => {
        const item = toggle.closest(".header__item--menu");
        if (!item) return;

        // Opening one dropdown closes the others.
        toggle.addEventListener("click", () => {
            const open = !isOpen(toggle);
            toggles.forEach((other) => setOpen(other, false));
            setOpen(toggle, open);
        });
        item.addEventListener("focusout", (event) => {
            if (!item.contains(event.relatedTarget)) setOpen(toggle, false);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        const open = toggles.find(isOpen);
        if (!open) return;
        setOpen(open, false);
        open.focus();
    });
}

export function initMobileMenu() {
    initMobileDialog();
    initDropdowns();
}
