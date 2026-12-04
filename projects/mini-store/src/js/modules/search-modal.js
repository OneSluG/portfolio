export function initSearchModal() {
  const modal = document.querySelector("[data-search-modal]");
  const openBtns = document.querySelectorAll("[data-search-open]");
  if (!modal || !openBtns.length) return;

  const closeBtns = modal.querySelectorAll("[data-search-close]");
  const input = modal.querySelector("[data-search-input]");
  let lastFocusedEl = null;

  const openModal = () => {
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      input?.focus();
    });
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";

    const onTransitionEnd = () => {
      modal.hidden = true;
      modal.removeEventListener("transitionend", onTransitionEnd);
      lastFocusedEl?.focus();
    };

    modal.addEventListener("transitionend", onTransitionEnd);
    setTimeout(() => {
      if (!modal.classList.contains("is-open")) {
        modal.hidden = true;
      }
    }, 300);
  };

  openBtns.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  closeBtns.forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}
