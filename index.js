const emailInput = document.getElementById("email");
const errorMsg = document.getElementById("error-message");
const subscribeBtn = document.getElementById("subscribeBtn");
const emailDisplay = document.getElementById("emailDisplay");
const mainView = document.getElementById("mainView");
const successView = document.getElementById("successView");

subscribeBtn.addEventListener("click", function (e) {
  e.preventDefault(); // evita que actúe como un submit

  const emailValue = emailInput.value.trim();

  if (!isValidEmail(emailValue)) {
    showError();
  } else {
    showSuccess(emailValue);
  }
});

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showError() {
  errorMsg.textContent = "Valid email required";
  errorMsg.style.display = "inline";

  //   aadirmos la clase que añade los estilos de error al input
  emailInput.classList.add("input-error");
}

//   limpia el error cuando el usuario vuelve a escribir
emailInput.addEventListener("input", function () {
  errorMsg.style.display = "none";
  emailInput.classList.remove("input-error");
});

function showSuccess(email) {
  emailDisplay.textContent = email;
  mainView.style.display = "none";
  successView.style.display = "block";
}

// DISMISS BUTTON
const dismissBtn = document.getElementById("dismissBtn");
dismissBtn.addEventListener("click", function () {
  successView.style.display = "none";
  mainView.style.display = "block";
  emailInput.value = "";
});
