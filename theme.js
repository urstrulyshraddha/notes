const THEMEKEY = "secondbraintheme";

export function initTheme() {
  const saved = localStorage.getItem(THEMEKEY) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeButton(saved);
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEMEKEY, next);
  updateThemeButton(next);
}

function updateThemeButton(theme) {
  const btn = document.getElementById("themetoggle");
  if (!btn) return;
  btn.innerHTML =
    theme === "dark"
      ? `<i data-lucide="sun" width="16" height="16"></i><span>Light</span>`
      : `<i data-lucide="moon" width="16" height="16"></i><span>Dark</span>`;
  if (window.lucide) window.lucide.createIcons();
}

export function renderIcons() {
  if (window.lucide) window.lucide.createIcons();
}
