// Small interactions for the portfolio. Keep this file dependency-free.
document.documentElement.classList.add("js-ready");

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const themeToggle = document.querySelector(".theme-toggle");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Open and close the mobile navigation.
function closeMenu() {
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navMenu.classList.toggle("open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// Switch between light and dark themes.
themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "light" : "dark";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to dark mode" : "Switch to light mode");
  themeToggle.setAttribute("title", isDark ? "Switch to dark mode" : "Switch to light mode");
});

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));
}

// Reveal content as it enters the viewport. Keep it visible on older browsers.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Show the back-to-top button after the visitor scrolls down.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 420);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Check the form fields locally; a static page cannot deliver messages.
const fields = [
  {
    input: document.querySelector("#full-name"),
    error: document.querySelector("#name-error"),
    message: "Please enter your name (at least 2 characters).",
    isValid: (value) => value.trim().length >= 2
  },
  {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    message: "Please enter a valid email address.",
    isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  },
  {
    input: document.querySelector("#subject"),
    error: document.querySelector("#subject-error"),
    message: "Please enter a subject (at least 3 characters).",
    isValid: (value) => value.trim().length >= 3
  },
  {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    message: "Please enter a message (at least 10 characters).",
    isValid: (value) => value.trim().length >= 10
  }
];

fields.forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalidField = null;

  fields.forEach(({ input, error, message, isValid }) => {
    const valid = isValid(input.value);
    input.setAttribute("aria-invalid", String(!valid));
    error.textContent = valid ? "" : message;
    if (!valid && !firstInvalidField) firstInvalidField = input;
  });

  if (firstInvalidField) {
    formStatus.textContent = "Please check the highlighted fields.";
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = "Thanks for your note! This demo doesn't send messages yet—connect a form service to receive it.";
  contactForm.reset();
  fields.forEach(({ input, error }) => {
    input.removeAttribute("aria-invalid");
    error.textContent = "";
  });
});

// Keep the copyright year current without editing the page each year.
document.querySelector("#current-year").textContent = new Date().getFullYear();
