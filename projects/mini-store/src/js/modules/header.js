// FILE: src/js/modules/header.js
export function initHeader() {
  const header = document.querySelector("[data-header]");
  const burger = document.querySelector("[data-burger]");
  const menu = document.querySelector("[data-mobile-menu]");
  const dropdown = document.querySelector("[data-dropdown]");
  const dropdownBtn = document.querySelector("[data-dropdown-btn]");

  if (header) {
    const toggleHeaderScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    toggleHeaderScroll();
    window.addEventListener("scroll", toggleHeaderScroll, { passive: true });
  }

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("is-open");
      burger.classList.toggle("is-active", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
  }

  if (dropdown && dropdownBtn) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.toggle("is-open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("is-open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
}
