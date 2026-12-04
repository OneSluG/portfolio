export function initForms() {
  const subscribeForm = document.querySelector("[data-subscribe-form]");

  if (subscribeForm) {
    const statusEl = document.createElement("p");
    statusEl.className = "subscribe__status";
    statusEl.setAttribute("role", "status");
    statusEl.setAttribute("aria-live", "polite");
    statusEl.hidden = true;
    subscribeForm.appendChild(statusEl);

    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const honeypot = subscribeForm.querySelector('input[name="website"]');
      if (honeypot && honeypot.value.trim() !== "") {
        subscribeForm.reset();
        return;
      }

      const emailInput = subscribeForm.querySelector('input[name="email"]');
      const email = emailInput ? emailInput.value.trim() : "";

      if (!email) return;

      statusEl.textContent = `Спасибо! Подписка оформлена на ${email}.`;
      statusEl.hidden = false;
      subscribeForm.reset();

      setTimeout(() => {
        statusEl.hidden = true;
      }, 5000);
    });
  }

  const searchForm = document.querySelector(".search-modal__form");
  const searchModal = document.querySelector("[data-search-modal]");

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      const input = searchForm.querySelector("[data-search-input]");
      const query = input ? input.value.trim().toLowerCase() : "";
      if (!query) return;

      const productCards = Array.from(document.querySelectorAll(".product-card"));

      if (productCards.length > 0) {
        e.preventDefault();

        const matchedCard = productCards.find((card) => {
          const title = card.querySelector(".product-card__title")?.textContent.toLowerCase() || "";
          return title.includes(query);
        });

        if (searchModal) {
          searchModal.classList.remove("is-open");
          searchModal.hidden = true;
          document.body.style.overflow = "";
        }

        const targetEl = matchedCard || document.querySelector("#shop");
        targetEl?.scrollIntoView({ behavior: "smooth", block: "center" });

        if (matchedCard) {
          matchedCard.style.outline = "2px solid var(--color-accent)";
          matchedCard.style.outlineOffset = "6px";
          setTimeout(() => {
            matchedCard.style.outline = "";
            matchedCard.style.outlineOffset = "";
          }, 2500);
        }

        searchForm.reset();
      }
    });
  }
}
