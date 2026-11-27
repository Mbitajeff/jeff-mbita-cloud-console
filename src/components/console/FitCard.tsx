"use client";

import Image from "next/image";
import { useState } from "react";
import { fitOptions } from "@/data/fit";
import { DashboardCard } from "./DashboardCard";
import styles from "./FitCard.module.css";

/** "Find your fit": pick what your team builds and see my closest work. */
export function FitCard() {
  const [picked, setPicked] = useState<string | null>(null);
  const fit = fitOptions.find((f) => f.id === picked);

  return (
    <DashboardCard
      icon="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01"
      title="Find your fit"
      description="What does your team build? See my matching work."
    >
      <div className={styles.chips} role="group" aria-label="What your team builds">
        {fitOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            className="chip"
            aria-pressed={picked === option.id}
            onClick={() => setPicked(picked === option.id ? null : option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {fit ? (
          <div className={styles.result}>
            <a href={fit.url} target="_blank" rel="noopener noreferrer" className={styles.project}>
              <span className={styles.kicker}>Best match</span>
              <strong>{fit.project} ↗</strong>
              <span>{fit.text}</span>
            </a>
            <div className={styles.badges}>
              {fit.badges.map((badge) => (
                <a key={badge.name} href={badge.url} target="_blank" rel="noopener noreferrer" className={styles.badge} title={badge.name}>
                  {badge.image ? (
                    <Image src={badge.image} alt="" width={40} height={40} />
                  ) : (
                    <span className={styles.mark}>{badge.mark}</span>
                  )}
                  <span>{badge.name}</span>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <p className={styles.hint}>Pick one. One tap, no forms.</p>
        )}
      </div>
    </DashboardCard>
  );
}
