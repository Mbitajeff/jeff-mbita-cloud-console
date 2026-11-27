import type { ReactNode } from "react";
import styles from "./CvSection.module.css";

/** A titled Classic CV section with a divider above it. */
export function CvSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.title}>
        {title}
      </h2>
      {children}
    </section>
  );
}
