export function initTestimonialsSlider() {
  const slider = document.querySelector("[data-testimonials-slider]");
  if (!slider) return;

  const track = slider.querySelector("[data-testimonials-track]");
  const slides = Array.from(slider.querySelectorAll("[data-testimonials-slide]"));
  const prevBtn = slider.querySelector("[data-testimonials-prev]");
  const nextBtn = slider.querySelector("[data-testimonials-next]");

  if (!track || slides.length <= 1) return;

  let currentIndex = 0;

  const updateSlider = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;
  };

  prevBtn?.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      updateSlider();
    }
  });

  nextBtn?.addEventListener("click", () => {
    if (currentIndex < slides.length - 1) {
      currentIndex += 1;
      updateSlider();
    }
  });

  updateSlider();
}
