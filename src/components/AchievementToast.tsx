"use client";

import { useEffect, useState } from "react";
import { ACHIEVEMENT_EVENT, achievementDefs } from "@/lib/achievements";
import styles from "./AchievementToast.module.css";

/** A short "Achievement unlocked" message in the corner, announced to screen readers too. */
export function AchievementToast() {
  const [title, setTitle] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const show = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const def = achievementDefs.find((d) => d.id === id);
      if (!def) return;
      setTitle(def.title);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setTitle(null), 3800);
    };
    window.addEventListener(ACHIEVEMENT_EVENT, show);
    return () => {
      window.removeEventListener(ACHIEVEMENT_EVENT, show);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {title && (
        <div className={`glass-modal ${styles.toast}`}>
          <span className={styles.icon} aria-hidden="true">
            ★
          </span>
          <span>
            <span className={styles.kicker}>Achievement unlocked</span>
            <strong>{title}</strong>
          </span>
        </div>
      )}
    </div>
  );
}
