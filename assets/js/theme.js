(() => {
  const storageKey = "portfolio-theme";
  const root = document.documentElement;
  let theme = "light";

  try {
    if (localStorage.getItem(storageKey) === "dark") theme = "dark";
  } catch {
    // The switches still work when browser storage is unavailable.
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
