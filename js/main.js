// One Can — shared scripts
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Simple front-end handling for forms (no backend yet).
  // Replace with Formspree/Getform action URLs when ready.
  document.querySelectorAll("form.simple").forEach((form) => {
    form.addEventListener("submit", (e) => {
      if (!form.action || form.action.includes(location.host)) {
        e.preventDefault();
        alert("Thanks! Form submissions will work once a form service (e.g. Formspree) is connected.");
      }
    });
  });
});
