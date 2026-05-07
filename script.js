function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();

  if (!name || !phone) {
    alert("Пожалуйста, заполните обязательные поля.");
    return;
  }

  alert("Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.");
  form.reset();
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");
    const target = id ? document.querySelector(id) : null;

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
