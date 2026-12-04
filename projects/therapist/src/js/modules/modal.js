export function initModals() {
  const triggers = document.querySelectorAll("[data-modal-open]");
  const dialogs = document.querySelectorAll("dialog.modal");

  if (!dialogs.length) return;

  const openModal = (dialog) => {
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  };

  const closeModal = (dialog) => {
    if (!dialog || !dialog.open) return;
    dialog.close();
    document.body.style.overflow = "";
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = trigger.getAttribute("data-modal-open");
      const targetDialog = document.getElementById(targetId);
      openModal(targetDialog);
    });
  });

  dialogs.forEach((dialog) => {
    const closeButtons = dialog.querySelectorAll("[data-modal-close]");
    const form = dialog.querySelector("[data-modal-form]");
    const statusEl = dialog.querySelector("[data-modal-status]");

    closeButtons.forEach((btn) => {
      btn.addEventListener("click", () => closeModal(dialog));
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeModal(dialog);
      }
    });

    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
    });

    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (statusEl) {
        statusEl.textContent = "Заявка принята! Администратор свяжется с вами для подтверждения времени.";
      }
      form.reset();

      setTimeout(() => {
        if (statusEl) statusEl.textContent = "";
        closeModal(dialog);
      }, 2000);
    });
  });
}
