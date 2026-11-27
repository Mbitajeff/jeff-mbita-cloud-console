import type { ReactNode } from "react";
import styles from "./ExperienceHeader.module.css";

/** Sticky glass bar at the top of each experience: "Jeff's <name>" plus optional extras. */
export function ExperienceHeader({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <header className={`glass-layer ${styles.header}`}>
      <span className={styles.brand}>
        <span className={styles.owner}>Jeff&apos;s</span> {name}
      </span>
      {children}
    </header>
  );
}
