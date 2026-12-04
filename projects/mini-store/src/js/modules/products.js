export function initProducts() {
  const cartCountEl = document.querySelector(".header__cart-count");
  const addToCartBtns = document.querySelectorAll("[data-add-to-cart]");
  let count = 0;

  addToCartBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      count += 1;
      if (cartCountEl) {
        cartCountEl.textContent = `(${count})`;
      }
    });
  });

  const sliders = document.querySelectorAll("[data-product-slider]");
  sliders.forEach((slider) => {
    const dots = slider.querySelectorAll("[data-slider-dot]");
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        dots.forEach((d) => {
          d.classList.remove("is-active");
          d.setAttribute("aria-selected", "false");
        });
        dot.classList.add("is-active");
        dot.setAttribute("aria-selected", "true");
      });
    });
  });
}
