// sassajordan.com: the mobile menu and the contact form.

// Mobile menu -----------------------------------------------------------------

(function () {
  var button = document.querySelector(".menu-button");
  if (!button) return;

  function setOpen(open) {
    document.body.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
  }

  button.addEventListener("click", function () {
    setOpen(!document.body.classList.contains("menu-open"));
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
  // close the menu if the window becomes wide enough for the normal links
  window.matchMedia("(min-width: 800px)").addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();


// Text that fills its block's width ------------------------------------------
// The font size follows from the width of the words (see .fit-text in site.css).

(function () {
  var items = document.querySelectorAll(".fit-text");
  if (!items.length || !document.fonts) return;
  document.fonts.ready.then(function () {
    items.forEach(function (el) {
      var probe = el.cloneNode(true);
      probe.style.cssText = "position:absolute;visibility:hidden;font-size:100px;white-space:nowrap;display:inline-block;margin:0";
      el.parentNode.appendChild(probe);
      var emWidth = probe.getBoundingClientRect().width / 100;
      probe.remove();
      if (emWidth > 0) el.style.setProperty("--fit-width", emWidth.toFixed(3));
    });
  });
})();


// Contact form ----------------------------------------------------------------
// Sends messages through Web3Forms (https://web3forms.com, free up to 250 a
// month). The access key goes in the form's data-access-key attribute in
// contact/index.html. Without a key, the visitor's email app opens instead.

(function () {
  var form = document.querySelector(".contact-form");
  if (!form) return;

  var button = form.querySelector("button[type=submit]");
  var fields = [
    { input: form.querySelector("#first-name"), name: "First Name" },
    { input: form.querySelector("#last-name"), name: "Last Name" },
    { input: form.querySelector("#email"), name: "Email" },
    { input: form.querySelector("#message"), name: "Message" },
  ];

  function showError(field, text) {
    var holder = field.input.parentNode;
    holder.classList.add("invalid");
    field.input.setAttribute("aria-invalid", "true");
    var note = document.createElement("span");
    note.className = "error-text";
    note.id = field.input.id + "-error";
    note.textContent = text;
    field.input.setAttribute("aria-describedby", note.id);
    holder.insertBefore(note, field.input);
  }

  function clearErrors() {
    form.querySelectorAll(".error-text").forEach(function (note) { note.remove(); });
    form.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
    fields.forEach(function (field) {
      field.input.removeAttribute("aria-invalid");
      field.input.removeAttribute("aria-describedby");
    });
  }

  function validate() {
    clearErrors();
    var firstBad = null;
    fields.forEach(function (field) {
      var value = field.input.value.trim();
      var problem = null;
      if (!value) problem = field.name + " is required.";
      else if (field.input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) problem = "Email is not valid.";
      if (problem) {
        showError(field, problem);
        if (!firstBad) firstBad = field.input;
      }
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function finish(text, isProblem) {
    var message = document.createElement("p");
    message.className = "form-message" + (isProblem ? " problem" : "");
    message.setAttribute("role", "status");
    message.textContent = text;
    if (isProblem) {
      form.appendChild(message);
    } else {
      form.replaceWith(message);
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validate()) return;

    var first = fields[0].input.value.trim();
    var last = fields[1].input.value.trim();
    var email = fields[2].input.value.trim();
    var text = fields[3].input.value.trim();
    var key = form.getAttribute("data-access-key");
    var address = form.getAttribute("data-email");

    // No key yet: hand the message to the visitor's own email app.
    if (!key) {
      var subject = "Message from " + first + " " + last + " (sassajordan.com)";
      var body = text + "\n\n" + first + " " + last + "\n" + email;
      window.location.href = "mailto:" + address + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      return;
    }

    form.querySelectorAll(".form-message").forEach(function (old) { old.remove(); });
    button.disabled = true;
    button.textContent = "Submitting";

    var payload = {
      access_key: key,
      subject: "New message from sassajordan.com",
      from_name: "sassajordan.com",
      name: first + " " + last,
      email: email,
      message: text,
    };
    // Hidden box that only bots tick. Like a plain HTML form, send it only when ticked.
    if (form.querySelector(".bot-field").checked) payload.botcheck = true;

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.success) throw new Error(result.message || "not sent");
        finish("Thank you!", false);
      })
      .catch(function () {
        button.disabled = false;
        button.textContent = "Send";
        finish("Sorry, your message could not be sent. Please email " + address + " instead.", true);
      });
  });
})();
