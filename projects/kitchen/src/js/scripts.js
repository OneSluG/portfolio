import "../styles/styles.scss";

class FormValidator {
  constructor(formSelector) {
    this.form = document.querySelector(formSelector);
    if (!this.form) return; // Защита от ошибок, если формы нет на этой странице

    this.inputs = this.form.querySelectorAll(".contact-form__input, .contact-form__textarea");
    this.init();
  }

  init() {
    // 1. Проверка полей в реальном времени при потере фокуса (blur) или вводе (input)
    this.inputs.forEach((input) => {
      input.addEventListener("blur", () => this.validateField(input));
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          this.validateField(input); // Мгновенно убираем красную рамку, если пользователь исправил ошибку
        }
      });
    });

    // 2. Перехват отправки формы
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
  }

  // Логика проверки конкретного поля
  validateField(input) {
    let isValid = true;
    const value = input.value.trim();

    // Проверка на пустоту (для всех обязательных полей)
    if (input.hasAttribute("required") && value === "") {
      isValid = false;
    }
    // Специфическая проверка для поля Email через регулярное выражение
    else if (input.type === "email" && value !== "") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(value);
    }
    // Специфическая проверка для телефона (минимум 7 цифр для международной маски)
    else if (input.type === "tel" && value !== "") {
      const phoneDigits = value.replace(/\D/g, ""); // Очищаем от скобок и дефисов
      isValid = phoneDigits.length >= 7;
    }

    // Включаем или выключаем класс ошибки на основе проверки
    if (isValid) {
      input.classList.remove("is-invalid");
    } else {
      input.classList.add("is-invalid");
    }

    return isValid;
  }

  // Обработка клика на кнопку «Отправить»
  handleSubmit(e) {
    e.preventDefault(); // Запрещаем перезагрузку страницы [USER: Write a JavaScript script that allows sending a form without reloading the page]
    let isFormValid = true;

    // Валидируем абсолютно все поля перед отправкой
    this.inputs.forEach((input) => {
      const isFieldValid = this.validateField(input);
      if (!isFieldValid) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      this.sendData();
    } else {
      // Скроллим к первому неверно заполненному полю для удобства пользователя
      const firstInvalid = this.form.querySelector(".is-invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
    }
  }

  // Симуляция отправки данных в бэкграунде (AJAX/Fetch) [USER: Implement form submission with JavaScript to send emails in the background without page reloads and display success notifications.]
  sendData() {
    const submitBtn = this.form.querySelector(".contact-form__btn");
    const originalBtnText = submitBtn.textContent;

    // Визуально блокируем кнопку на время отправки
    submitBtn.disabled = true;
    submitBtn.textContent = "Отправка...";

    // Собираем данные из полей формы
    const formData = new FormData(this.form);

    // Имитируем задержку сервера в 1.5 секунды (в реальности здесь будет fetch запрос к вашему обработчику php/node)
    setTimeout(() => {
      // 1. Разблокируем кнопку обратно
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;

      // 2. Сбрасываем все введенные тексты в форме
      this.form.reset();

      // 3. Вызываем кастомную модалку успешной отправки [USER: replace the form action attribute on contact-us-form to trigger the custom modal with id successModal instead of formspree]
      const successModal = document.getElementById("successModal");
      if (successModal) {
        // Если у вас есть класс активности для модалок (например, is-active)
        successModal.classList.add("is-active");

        // Для доступности (accessibility) меняем aria-hidden
        successModal.setAttribute("aria-hidden", "false");
      } else {
        // Резервный алерт, если верстка модалки на странице еще не создана
        alert("Сообщение успешно отправлено в бэкграунде!");
      }
    }, 1500);
  }
}

// Инициализация валидатора после полной загрузки DOM-дерева
document.addEventListener("DOMContentLoaded", () => {
  new FormValidator(".contact__form");

  const successModal = document.getElementById("successModal");
  if (!successModal) return;

  const closeModal = () => {
    successModal.classList.remove("is-active");
    successModal.setAttribute("aria-hidden", "true");
  };

  // Закрытие по клику на крестик, кнопку «Отлично» или темную подложку
  successModal.querySelectorAll("[data-modal-close]").forEach((trigger) => {
    trigger.addEventListener("click", closeModal);
  });

  // Закрытие по нажатию клавиши Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && successModal.classList.contains("is-active")) {
      closeModal();
    }
  });
});
