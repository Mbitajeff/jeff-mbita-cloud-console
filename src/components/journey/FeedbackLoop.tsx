import styles from "./FeedbackLoop.module.css";

/** A feedback control loop: target, controller, plant, output and sensor feedback. */
export function FeedbackLoop() {
  return (
    <svg viewBox="0 0 420 240" role="img" aria-label="A feedback control loop" className={styles.diagram}>
      <path className={styles.flow} d="M60 100 L120 100 M200 100 L250 100 M330 100 L380 100 M355 100 L355 190 L80 190 L80 118" />
      <circle className={styles.node} cx="80" cy="100" r="16" />
      <text className={styles.label} x="80" y="105" textAnchor="middle">
        Σ
      </text>
      <rect className={styles.node} x="120" y="80" width="80" height="40" rx="8" />
      <text className={styles.label} x="160" y="105" textAnchor="middle">
        Controller
      </text>
      <rect className={styles.node} x="250" y="80" width="80" height="40" rx="8" />
      <text className={styles.label} x="290" y="105" textAnchor="middle">
        Plant
      </text>
      <rect className={styles.sensor} x="180" y="172" width="100" height="36" rx="8" />
      <text className={styles.sensorLabel} x="230" y="195" textAnchor="middle">
        Sensor feedback
      </text>
      <text className={styles.tag} x="20" y="96">
        target
      </text>
      <text className={styles.tag} x="368" y="90">
        output
      </text>
    </svg>
  );
}
