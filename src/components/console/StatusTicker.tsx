import { tickerLines } from "@/data/consoleTicker";
import styles from "./StatusTicker.module.css";

/** A slow scrolling log line under the Console header. Decorative, so hidden from screen readers. */
export function StatusTicker() {
  // The list is drawn twice so the scroll can loop without a gap.
  const lines = [...tickerLines, ...tickerLines];
  return (
    <div className={`glass-layer ${styles.ticker}`} aria-hidden="true">
      <div className={styles.track}>
        {lines.map((line, i) => (
          <span key={i} className={styles.line}>
            <span className={styles.ok}>[OK]</span>
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
