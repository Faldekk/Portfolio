(() => {
  const storageKey = "portfolio-theme";
  const root = document.documentElement;
  let theme = "dark";
  const url = new URL(location.href);
  const requested = url.searchParams.get("theme");

  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") theme = stored;
  } catch {
    // The switches still work when browser storage is unavailable.
  }

  if (requested === "light" || requested === "dark") {
    theme = requested;
    try {
      localStorage.setItem(storageKey, theme);
      url.searchParams.delete("theme");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch {
      // The requested appearance is still applied for this page.
    }
  }

  root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const switcher = document.querySelector(".theme-switch");
    if (!switcher) return;
    const buttons = switcher.querySelectorAll("button[data-theme-choice]");

    function selectTheme(value) {
      root.dataset.theme = value;
      for (const button of buttons) {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.themeChoice === value),
        );
      }
    }

    selectTheme(theme);
    switcher.hidden = false;
    for (const button of buttons) {
      button.addEventListener("click", () => {
        const value = button.dataset.themeChoice;
        selectTheme(value);
        try {
          localStorage.setItem(storageKey, value);
        } catch {
          // The current page still reflects the chosen theme.
        }
      });
    }
  });
})();
