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

/** The theme showing right now, read from <html>. Browser only. */
export function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/** Switches between dark and light and remembers the choice. Browser only. */
export function toggleTheme(): Theme {
  const next: Theme = readTheme() === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // storage can be blocked (private mode); the switch still works for this visit
  }
  return next;
}
