"use strict";

const main = document.querySelector("main");
const formCard = document.querySelector(".form-card");
const successCard = document.querySelector(".success-card");
const emailPlaceholder = document.querySelector(".email-placeholder");
const prompt = document.querySelector(".not-valid-email-prompt");
const red = getComputedStyle(document.documentElement).getPropertyValue("--red").trim();
const emailField = document.querySelector("#email");

const validate = new JustValidate("#form", {
  errorLabelStyle: {
    color: red,
  },
});

validate
  .addField(
    "#email",
    [
      { rule: "required", errorMessage: "Valid email required" },
      { rule: "email", errorMessage: "Valid email required" },
    ],
    { errorsContainer: ".not-valid-email-prompt" },
  )
  .onFail((event) => {
    prompt.classList.add("not-valid-email-prompt-active");
    emailField.classList.add("input-incorrect-value");
  })
  .onSuccess((event) => {
    emailPlaceholder.textContent = event.target.elements.email.value;
    formCard.classList.add("form-card-inactive");
    successCard.classList.add("success-card-active");
    main.classList.add("main-success");
    event.target.reset();
  });

function handleDismiss() {
  formCard.classList.remove("form-card-inactive");
  successCard.classList.remove("success-card-active");
  main.classList.remove("main-success");
}

// document.querySelector("form").addEventListener("submit", handleForm);
document.querySelector("#dismiss-btn").addEventListener("click", handleDismiss);
