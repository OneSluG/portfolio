import "@/styles/styles.scss";
import "virtual:svg-icons-register";
import { initHeader } from "./modules/header.js";
import { initHeroSlider } from "./modules/hero-slider.js";
import { initProducts } from "./modules/products.js";
import { initTestimonialsSlider } from "./modules/testimonials-slider.js";
import { initSearchModal } from "./modules/search-modal.js";
import { initForms } from "./modules/forms.js";

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initHeroSlider();
  initProducts();
  initTestimonialsSlider();
  initSearchModal();
  initForms();
});
