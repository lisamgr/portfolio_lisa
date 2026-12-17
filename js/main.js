const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function readTheme() {
  try {
    return localStorage.getItem("theme") || "light";
  } catch {
    return "light";
  }
}

function setTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";

  if (toggle) {
    toggle.setAttribute("aria-pressed", String(isDark));
    const label = toggle.querySelector(".theme-label");
    const icon = toggle.querySelector(".theme-icon");
    if (label) {
      label.textContent = isDark ? "Light mode" : "Dark mode";
    }
    if (icon) {
      icon.textContent = isDark ? "☀" : "☾";
    }
  }

  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {}
}

setTheme(readTheme());

toggle?.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});
