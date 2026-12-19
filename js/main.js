(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const form = document.getElementById("booking-form");
  if (!form) return;

  const success = document.getElementById("form-success");
  const error = document.getElementById("form-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    error.hidden = true;
    success.hidden = true;

    const name = form.elements.namedItem("name").value.trim();
    const contact = form.elements.namedItem("contact").value.trim();
    const interest = form.elements.namedItem("interest").value;

    if (!name || !contact) {
      error.hidden = false;
      error.textContent = "请填写称呼和微信或手机号，方便我们回复您。";
      return;
    }

    const payload = {
      name: name,
      contact: contact,
      interest: interest,
      note: form.elements.namedItem("note").value.trim(),
      savedAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem("momo-booking") || "[]");
      existing.push(payload);
      localStorage.setItem("momo-booking", JSON.stringify(existing));
    } catch (err) {
      /* localStorage may be unavailable; the on-page confirmation still stands */
    }

    form.reset();
    success.hidden = false;
    success.focus();
  });
})();
