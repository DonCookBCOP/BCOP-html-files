/* =========================================================================
   V2 Builder Co-Op Network — Shared Site JS
   No localStorage, no sessionStorage, no framework. In-memory only.
   ========================================================================= */

/* -------------------------------------------------------------------------
   FOUNDING MEMBER COUNTER — change these two numbers in ONE place.
   They drive every "X of 25 remaining" pill across the site.
   ------------------------------------------------------------------------- */
const FOUNDING_TOTAL = 25;
const FOUNDING_TAKEN = 4; // <-- update as founding members commit

/* -------------------------------------------------------------------------
   FORM ENDPOINT — replace with your real endpoint when ready.
   Options:
     • GoHighLevel form action URL
     • Netlify Forms (add `netlify` attribute to <form> and remove action)
     • Formspree: https://formspree.io/f/YOUR_ID
   Search for FORM-ENDPOINT-TO-REPLACE across all .html files to find every form.
   ------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  setFoundingCounter();
  wireMobileNav();
  wireAccordions();
  wireForms();
  markActiveNav();
});

/* ---------- Founding member counter ---------- */
function setFoundingCounter() {
  const remaining = Math.max(0, FOUNDING_TOTAL - FOUNDING_TAKEN);
  document.querySelectorAll("[data-counter-remaining]").forEach(el => {
    el.textContent = remaining;
  });
  document.querySelectorAll("[data-counter-total]").forEach(el => {
    el.textContent = FOUNDING_TOTAL;
  });
  document.querySelectorAll("[data-counter-taken]").forEach(el => {
    el.textContent = FOUNDING_TAKEN;
  });
}

/* ---------- Mobile nav ---------- */
function wireMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  // Close when a link is tapped on mobile
  nav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      if (window.innerWidth < 900) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

/* ---------- Accordions ----------
   We use native <details>/<summary> for accessibility; this just makes them
   mutually-exclusive within a group when data-accordion-exclusive is set. */
function wireAccordions() {
  document.querySelectorAll("[data-accordion-exclusive]").forEach(group => {
    const items = group.querySelectorAll("details");
    items.forEach(d => {
      d.addEventListener("toggle", () => {
        if (d.open) {
          items.forEach(other => { if (other !== d) other.open = false; });
        }
      });
    });
  });
}

/* ---------- Forms: validation + success state ---------- */
function wireForms() {
  document.querySelectorAll("form[data-validated]").forEach(form => {
    form.setAttribute("novalidate", "true");
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!validateForm(form)) return;
      // In production, you'd POST to the form action. We simulate success here.
      // To enable a real POST, remove the e.preventDefault() above OR uncomment:
      // form.submit();
      showFormSuccess(form);
    });
    // Live-clear errors as user fixes them
    form.querySelectorAll("input, select, textarea").forEach(field => {
      field.addEventListener("input", () => clearFieldError(field));
      field.addEventListener("change", () => clearFieldError(field));
    });
  });
}

function validateForm(form) {
  let firstInvalid = null;
  form.querySelectorAll("[required], [data-validate]").forEach(field => {
    const ok = validateField(field);
    if (!ok && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

function validateField(field) {
  const row = field.closest(".form-row");
  let valid = true;
  let msg = "";

  const value = (field.value || "").trim();

  if (field.hasAttribute("required") && !value) {
    valid = false; msg = "This field is required.";
  } else if (field.type === "email" && value) {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!ok) { valid = false; msg = "Please enter a valid email address."; }
  } else if (field.dataset.validate === "phone" && value) {
    const digits = value.replace(/[^\d]/g, "");
    if (digits.length < 7) { valid = false; msg = "Please enter a valid phone number."; }
  }

  if (row) {
    if (!valid) {
      row.classList.add("has-error");
      let err = row.querySelector(".field-error");
      if (!err) {
        err = document.createElement("span");
        err.className = "field-error";
        row.appendChild(err);
      }
      err.textContent = msg;
    } else {
      row.classList.remove("has-error");
    }
  }
  return valid;
}

function clearFieldError(field) {
  const row = field.closest(".form-row");
  if (row) row.classList.remove("has-error");
}

function showFormSuccess(form) {
  let panel = form.querySelector(".form-success");
  if (!panel) {
    panel = document.createElement("div");
    panel.className = "form-success";
    panel.setAttribute("role", "status");
    panel.setAttribute("aria-live", "polite");
    panel.innerHTML = "<strong>Got it.</strong> We'll be in touch within one business day. If your need is urgent, email us directly.";
    form.appendChild(panel);
  }
  panel.classList.add("is-visible");
  // Disable the form so it can't be re-submitted
  form.querySelectorAll("input, select, textarea, button").forEach(el => el.setAttribute("disabled", "true"));
  // Scroll the success panel into view
  panel.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ---------- Highlight current page in nav ---------- */
function markActiveNav() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".primary-nav a").forEach(a => {
    const href = a.getAttribute("href");
    if (href && href === path) a.classList.add("is-active");
  });
}
