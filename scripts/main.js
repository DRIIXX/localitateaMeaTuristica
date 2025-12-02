const THEME_KEY = "brasov-theme";
const NAME_KEY = "lastVisitorName";

function applyStoredTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = stored || (prefersDark ? "dark" : "light");
  setTheme(theme);
}

function setTheme(theme) {
  const body = document.body;
  if (!body) return;
  body.classList.toggle("theme-light", theme === "light");
  body.classList.toggle("theme-dark", theme === "dark");
  localStorage.setItem(THEME_KEY, theme);
  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.textContent = theme === "light" ? "Temă: Luminos" : "Temă: Întunecat";
  }
}

function setupThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("theme-light") ? "dark" : "light";
    setTheme(nextTheme);
  });
}

function highlightNav() {
  const page = document.documentElement.dataset.page || document.body.dataset.page;
  const links = document.querySelectorAll(".main-nav a");
  links.forEach((link) => {
    const matches = link.dataset.page === page;
    link.classList.toggle("active", matches);
  });
}

function setupScrollReveal() {
  const targets = document.querySelectorAll("[data-animate]");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  targets.forEach((el) => observer.observe(el));
}

function setupWelcome() {
  const banner = document.querySelector(".welcome-text");
  if (!banner) return;
  const name = localStorage.getItem(NAME_KEY);
  if (name) {
    banner.textContent = `Bun venit înapoi, ${name}! Tururile tale te așteaptă.`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyStoredTheme();
  setupThemeToggle();
  highlightNav();
  setupScrollReveal();
  setupWelcome();
});
