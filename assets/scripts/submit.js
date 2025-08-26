const form = document.getElementById("notification-form");
const emailInput = form.querySelector('input[name="email"]');
const emailError = form.querySelector('input[name="email"] + .input-error');
const submitResult = document.querySelector("#submit-result");
const emailRegex = /^\S+@\S+\.\S+$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const email = data.get("email");

  let error = "";

  if (!email.trim()) {
    error = "Oops! The field should not be empty.";
  } else if (!emailRegex.test(email)) {
    error = "Oops! That doesn’t look like an email address";
  }

  if (error) {
    emailError.textContent = error;
    emailInput.setAttribute("aria-invalid", "true");
    emailInput.setAttribute("aria-errormessage", error);
    submitResult.textContent = "";
    submitResult.setAttribute("aria-hidden", "true");
  } else {
    emailError.textContent = "";
    emailInput.setAttribute("aria-invalid", "false");
    emailInput.removeAttribute("aria-errormessage");
    emailInput.value = "";
    submitResult.textContent = "Success! You will receive the notification.";
    submitResult.setAttribute("aria-hidden", "false");
  }
});
