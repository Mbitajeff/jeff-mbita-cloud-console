import styles from "./SystemOnline.module.css";

/** The green status pill in the Console header. */
export function SystemOnline() {
  return (
    <span className={styles.pill} title="Simulated status for this portfolio, not a live infrastructure check">
      <span className={styles.dot} aria-hidden="true" />
      SYSTEM ONLINE
    </span>
  );
}
