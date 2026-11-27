"use client";

import { useSyncExternalStore } from "react";
import { readTheme, toggleTheme, type Theme } from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

/* The source of truth is the data-theme attribute on <html>, set before paint. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  // null on the server: the icon renders once the browser knows the theme
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);

  const label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <button type="button" className={`glass ${styles.toggle}`} onClick={toggleTheme} aria-label={label} title={label}>
      {theme === "light" && (
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        </svg>
      )}
      {theme === "dark" && (
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  );
}
