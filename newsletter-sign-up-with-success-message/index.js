"use strict";

const main = document.querySelector("main");
const formCard = document.querySelector(".form-card");
const successCard = document.querySelector(".success-card");
const emailPlaceholder = document.querySelector(".email-placeholder");

function handleForm(event) {
  event.preventDefault();
  formCard.classList.add("form-card-inactive");
  successCard.classList.add("success-card-active");
  main.classList.add("main-success");
  emailPlaceholder.innerText = event.target.elements.email.value;
  event.target.reset();
}

function handleDismiss() {
  formCard.classList.remove("form-card-inactive");
  successCard.classList.remove("success-card-active");
  main.classList.remove("main-success");
}

document.querySelector("form").addEventListener("submit", handleForm);
document.querySelector("#dismiss-btn").addEventListener("click", handleDismiss);
