// Leave browser validation in place unless this enhancement loads successfully.
const estimateForm = document.querySelector(".estimate-form");
if (estimateForm) {
  const summary = document.getElementById("form-errors");
  const response = document.getElementById("form-response");
  const submitButton = estimateForm.querySelector('button[type="submit"]');
  const fields = [
    { id: "name", label: "Name", empty: "Enter your name." },
    { id: "email", label: "Email", empty: "Enter your email address.", invalid: "Enter an email address in the format name@example.com." },
    { id: "request", label: "Project description", empty: "Enter a short description of your project." }
  ].map((item) => ({ ...item, input: document.getElementById(item.id), error: document.getElementById(item.id + "-error") }));

  if (summary && response && submitButton && fields.every((field) => field.input && field.error)) {
    estimateForm.noValidate = true;
    let attempted = false;

    function errorFor(field) {
      if (!field.input.value.trim()) return field.empty;
      if (field.input.validity.typeMismatch) return field.invalid;
      if (field.serverError) return field.serverError;
      return "";
    }

    function showErrors(focusSummary) {
      const errors = [];
      fields.forEach((field) => {
        const message = errorFor(field);
        field.error.textContent = message;
        field.error.hidden = !message;
        if (message) {
          field.input.setAttribute("aria-invalid", "true");
          errors.push({ field, message });
        } else {
          field.input.removeAttribute("aria-invalid");
        }
      });

      summary.replaceChildren();
      summary.hidden = errors.length === 0;
      if (errors.length) {
        const heading = document.createElement("p");
        heading.textContent = "Please correct " + (errors.length === 1 ? "this error:" : "these errors:");
        const list = document.createElement("ul");
        errors.forEach(({ field, message }) => {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.href = "#" + field.id;
          link.textContent = field.label + ": " + message;
          link.addEventListener("click", (event) => {
            event.preventDefault();
            field.input.focus();
          });
          item.append(link);
          list.append(item);
        });
        summary.append(heading, list);
        if (focusSummary) summary.focus();
      }
      return errors.length === 0;
    }

    fields.forEach((field) => {
      field.input.addEventListener("input", () => {
        field.serverError = "";
        if (attempted) showErrors(false);
      });
    });

    estimateForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      attempted = true;
      response.hidden = true;
      if (!showErrors(true)) return;

      submitButton.disabled = true;
      response.removeAttribute("data-error");
      response.textContent = "Sending your request…";
      response.hidden = false;
      try {
        const result = await fetch(estimateForm.action, {
          method: "POST",
          body: new FormData(estimateForm),
          headers: { Accept: "application/json" }
        });
        if (!result.ok) {
          let data = {};
          try { data = await result.json(); } catch (_) { /* The service may not return JSON. */ }
          let matched = false;
          if (Array.isArray(data.errors)) {
            data.errors.forEach((error) => {
              const field = fields.find((item) =>
                error.field && [item.id, item.input.name].some(
                  (name) => name.toLowerCase() === String(error.field).toLowerCase()
                )
              );
              if (field) {
                field.serverError = typeof error.message === "string" && error.message.trim()
                  ? error.message : "Please check this field and try again.";
                matched = true;
              }
            });
          }
          if (matched) {
            response.hidden = true;
            showErrors(true);
          } else {
            response.setAttribute("data-error", "true");
            response.textContent = "Your request could not be sent. Please try again, or email ramosphotos01@gmail.com.";
            response.focus();
          }
          return;
        }
        estimateForm.reset();
        attempted = false;
        response.textContent = "Your request was sent. Thank you for getting in touch.";
        response.focus();
      } catch (_) {
        response.setAttribute("data-error", "true");
        response.textContent = "Your request could not be sent. Check your connection and try again, or email ramosphotos01@gmail.com.";
        response.focus();
      } finally {
        submitButton.disabled = false;
      }
    });
  }
}
