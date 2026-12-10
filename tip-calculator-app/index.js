"use strict";

const form = document.querySelector("form");
const [tipAmount, totalAmount] = document.querySelectorAll(".result > div > *");
const bill = document.querySelector(".input-bill");
const people = document.querySelector(".input-people");

var validator;
initValidator();

customTip.addEventListener("focus", (event) => {
  const radio = event.target.closest("div")?.querySelector('input[type="radio"]');
  if (radio) radio.checked = true;
});

document.querySelector(".result button").addEventListener("click", () => {
  form.reset();
  resetResult();
});

form.addEventListener("input", async (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement)) return;

  const isValid = await validator.revalidate();
  if (isValid) {
    calculateTips(parseInt(bill.value), parseInt(people.value), getTip());
  } else {
    resetResult();
  }
});

function initValidator() {
  validator = new JustValidate(form, {
    focusInvalidField: false,
  });

  validator.addField(
    "#bill",
    [
      {
        validator: (value) => Number(value) > 0,
        errorMessage: "Can't be zero",
      },
      {
        rule: "required",
        errorMessage: "Can't be empty",
      },
    ],
    { errorsContainer: "#bill-error" },
  );

  validator.addField(
    "#numberOfPeople",
    [
      {
        rule: "integer",
        errorMessage: "Must be a whole number",
      },
      {
        validator: (value) => Number(value) > 0,
        errorMessage: "Can't be zero",
      },
      {
        rule: "required",
        errorMessage: "Can't be empty",
      },
    ],
    { errorsContainer: "#numberOfPeople-error" },
  );

  validator.addField(
    'input[name="tip"]',
    [
      {
        validator: () => {
          const tip = Number(getTip());
          return Number.isFinite(tip) && tip > 0;
        },
      },
    ],
    { errorsContainer: "#tip-error" },
  );
}

function resetResult() {
  tipAmount.querySelector(".field-amount").innerText = "0.00";
  totalAmount.querySelector(".field-amount").innerText = "0.00";
}

function calculateTips(bill, people, tip) {
  tipAmount.querySelector(".field-amount").innerText = ((bill * tip) / 100 / people).toFixed(2);
  totalAmount.querySelector(".field-amount").innerText = ((bill * (100 + tip)) / 100 / people).toFixed(2);
}

function getTip() {
  const checked = form.querySelector('input[name="tip"]:checked');
  if (!checked) {
    return;
  }

  if (checked.id == "custom") {
    const input = checked.closest("div").querySelector(`input[type="number"]`);
    return parseInt(input.value);
  }

  return parseInt(checked?.value);
}
