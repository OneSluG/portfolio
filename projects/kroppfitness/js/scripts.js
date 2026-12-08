document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.querySelector(".burger-button");
  const mobileMenu = document.querySelector(".header-mobile-menu");
  const body = document.body;

  // Проверяем, что элементы существуют на странице
  if (!burgerBtn || !mobileMenu) return;

  // Единая функция для закрытия меню
  const closeMenu = () => {
    burgerBtn.classList.remove("is-active");
    burgerBtn.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-active");
    mobileMenu.setAttribute("aria-hidden", "true");
    body.classList.remove("is-menu-opened");
  };

  // 1. Открытие/закрытие по клику на бургер
  burgerBtn.addEventListener("click", () => {
    const isActive = burgerBtn.classList.toggle("is-active");
    burgerBtn.setAttribute("aria-expanded", isActive);

    mobileMenu.classList.toggle("is-active", isActive);
    mobileMenu.setAttribute("aria-hidden", !isActive);

    body.classList.toggle("is-menu-opened", isActive);
  });

  // 2. Закрытие при клике по любой ссылке внутри меню
  const menuLinks = mobileMenu.querySelectorAll(".header-mobile-menu__link");
  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // 3. Закрытие по нажатию на клавишу Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("is-active")) {
      closeMenu();
      burgerBtn.focus(); // Возвращаем фокус на кнопку для доступности
    }
  });

  // 4. Защита: закрываем меню при переходе на десктоп (например, при повороте планшета)
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && mobileMenu.classList.contains("is-active")) {
      closeMenu();
    }
  });
});
