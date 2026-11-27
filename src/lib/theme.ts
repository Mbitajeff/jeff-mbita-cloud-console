export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "jm-theme";

/**
 * Runs in <head> before the page paints, so the right theme shows
 * immediately with no flash. Order: the visitor's saved choice,
 * then their device setting, then dark.
 */
export const themeInitScript = `(function () {
  try {
    var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = saved === "light" || saved === "dark"
      ? saved
      : window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();`;
