import type { ReactNode } from "react";
import styles from "./ConsolePageHeader.module.css";

/** The title row at the top of each Console view, with optional actions on the right. */
export function ConsolePageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className={styles.header}>
      <div>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  );
}
