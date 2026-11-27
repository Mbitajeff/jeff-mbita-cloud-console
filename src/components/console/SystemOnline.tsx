"use client";

import { useRef, useSyncExternalStore } from "react";
import { allCertifications } from "@/data/certifications";
import { achievementDefs, getServerUnlocked, getUnlocked, subscribeAchievements } from "@/lib/achievements";
import { useVisits } from "@/lib/useVisits";
import styles from "./SystemOnline.module.css";

/** What the status panel lists. A playful, clearly simulated view of the site. */
const statusRows = [
  { name: "Console", value: "ONLINE" },
  { name: "Terminal", value: "ONLINE" },
  { name: "Credential registry", value: `${allCertifications.length} LISTED` },
  { name: "Governance kit CI", value: "PASSING" },
  { name: "Simulated latency", value: "28ms" },
  { name: "Simulated uptime", value: "99.9%" },
];

/** The green status pill in the Console header. Opens a small status panel. */
export function SystemOnline() {
  const dialog = useRef<HTMLDialogElement>(null);
  const visits = useVisits();
  const unlocked = useSyncExternalStore(subscribeAchievements, getUnlocked, getServerUnlocked);
  const rows = visits === null ? statusRows : [...statusRows, { name: "Visits since launch", value: visits.toLocaleString("en-US") }];

  return (
    <>
      <button
        type="button"
        className={styles.pill}
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label="System online: view simulated status"
      >
        <span className={styles.dot} aria-hidden="true" />
        <span className={styles.text}>SYSTEM ONLINE</span>
      </button>

      <dialog
        ref={dialog}
        className={`glass-modal ${styles.dialog}`}
        aria-labelledby="status-title"
        // A click on the backdrop lands on the dialog itself: close it.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className={styles.head}>
          <div>
            <h2 id="status-title" className={styles.title}>
              <span className={styles.dot} aria-hidden="true" />
              SYSTEM STATUS
            </h2>
            <p className={styles.note}>Simulated UI status, not a live infrastructure check.</p>
          </div>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label="Close">
            ×
          </button>
        </div>
        <dl className={styles.rows}>
          {rows.map((row) => (
            <div key={row.name} className={styles.row}>
              <dt>{row.name}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        <h3 className={styles.achTitle}>
          Achievements <span>{unlocked.length}/{achievementDefs.length}</span>
        </h3>
        <ul className={styles.achievements}>
          {achievementDefs.map((a) => {
            const on = unlocked.includes(a.id);
            return (
              <li key={a.id} className={styles.achievement} data-on={on}>
                <span className={styles.achName}>
                  <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={a.icon} />
                  </svg>
                  {a.title}
                  <span className={styles.srOnly}>{on ? " (unlocked)" : " (locked)"}</span>
                </span>
                <span className={styles.achText}>{a.text}</span>
              </li>
            );
          })}
        </ul>
      </dialog>
    </>
  );
}
