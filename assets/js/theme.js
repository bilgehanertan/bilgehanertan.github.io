// Loaded synchronously in <head> so the stored or system theme applies before first paint.
(function () {
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const stored = () => {
    try {
      const value = localStorage.getItem("theme");
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null;
    }
  };

  const apply = () => {
    root.dataset.theme = stored() || (media.matches ? "dark" : "light");
  };

  // "light" or "dark" pins the theme; anything else follows the system again.
  window.setThemeSetting = (setting) => {
    try {
      if (setting === "light" || setting === "dark") localStorage.setItem("theme", setting);
      else localStorage.removeItem("theme");
    } catch (e) {}
    apply();
  };

  media.addEventListener("change", () => {
    if (!stored()) apply();
  });

  apply();
})();
