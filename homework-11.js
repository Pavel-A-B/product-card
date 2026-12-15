import { Form } from "./Form.js";
import { Modal } from "./Modal.js";

const footerForm = document.getElementById("footer__form");
const footerInput = document.getElementById("foter_input");

footerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const emailValue = footerInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailValue)) {
    alert("Некорректный формат email");
  }

  console.log({ email: emailValue });
  footerForm.reset();
});

let user = null;

const regModal = new Modal("modal");
const regForm = new Form("modal__form");
const registrationBtn = document.querySelector(".registrationBtn");
const overlay = document.querySelector(".overlay");

registrationBtn.addEventListener("click", () => {
  regModal.open();
});

overlay.addEventListener('click', () => {
  regModal.close();
  regForm.reset();
});

regForm.form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!regForm.isValid()) {
    alert("Пожалуйста, заполните все поля корректно.");
  }

  const values = regForm.getValues();

  const userData = { ...values };
  delete userData.repeatPassword;
  userData.createdOn = new Date();

  user = userData;

  console.log(user);
  alert("Регистрация успешно завершена");
  regForm.reset();
  regModal.close();
});
