export function initTestimonialsSlider() {
  const slider = document.querySelector("[data-testimonials-slider]");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll("[data-testimonial-slide]"));
  const prevBtn = slider.querySelector("[data-testimonial-prev]");
  const nextBtn = slider.querySelector("[data-testimonial-next]");

  if (slides.length <= 1) return;

  let currentIndex = 0;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      const isActive = i === index;
      slide.classList.toggle("is-active", isActive);
      slide.hidden = !isActive;
    });
  };

  prevBtn?.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });

  nextBtn?.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });
}
