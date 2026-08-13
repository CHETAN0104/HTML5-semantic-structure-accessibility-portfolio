(() => {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.querySelector(".contact-form");
  if (!form) return;

  const status = document.querySelector("#form-status");

  const setError = (input, message) => {
    const error = document.querySelector(`#${input.id}-error`);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;
    let firstInvalid = null;

    setError(name, "");
    setError(email, "");
    setError(message, "");
    if (status) status.textContent = "";

    if (!name.value.trim()) {
      setError(name, "Please enter your full name.");
      firstInvalid ??= name;
    }

    if (!email.validity.valid || !email.value.trim()) {
      setError(email, "Please enter a valid email address.");
      firstInvalid ??= email;
    }

    if (!message.value.trim()) {
      setError(message, "Please enter a message.");
      firstInvalid ??= message;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      if (status) status.textContent = "Please correct the highlighted fields.";
      return;
    }

    if (status) status.textContent = "Thanks! Your message passed validation. Connect this form to a server or form service to send it.";
    form.reset();
  });
})();
