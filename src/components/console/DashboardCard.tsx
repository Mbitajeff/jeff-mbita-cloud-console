import type { ReactNode } from "react";
import styles from "./DashboardCard.module.css";

/** A glass card on the Dashboard with an icon, a title and a one-line description. */
export function DashboardCard({ icon, title, description, children }: { icon: string; title: string; description: ReactNode; children: ReactNode }) {
  return (
    <section className={`glass ${styles.card}`} aria-labelledby={`${title.replace(/\W+/g, "-").toLowerCase()}-title`}>
      <div className={styles.head}>
        <span className={styles.icon} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path d={icon} />
          </svg>
        </span>
        <div>
          <h2 id={`${title.replace(/\W+/g, "-").toLowerCase()}-title`} className={styles.title}>
            {title}
          </h2>
          <p className={styles.description}>{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
