"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { unlock } from "@/lib/achievements";
import { consoleViews } from "@/lib/consoleNav";
import { DashboardCard } from "./DashboardCard";
import styles from "./DeployCard.module.css";

/** Each stage and how long it takes, in seconds. They add up to the total shown at the end. */
const stages = [
  { name: "Checkout", seconds: 0.2 },
  { name: "Lint and unit tests", seconds: 1.1 },
  { name: "Security scan", seconds: 1.4 },
  { name: "Terraform plan", seconds: 0.9 },
  { name: "Deploy to CloudFront", seconds: 1.2 },
];

const total = stages.reduce((sum, s) => sum + s.seconds, 0).toFixed(1);

/** "Deploy me": a harmless pretend pipeline that ends at my contact form. */
export function DeployCard() {
  // -1 idle, 0..n-1 running that stage, n finished
  const [step, setStep] = useState(-1);
  const running = step >= 0 && step < stages.length;
  const done = step === stages.length;

  useEffect(() => {
    if (done) unlock("deployer");
  }, [done]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep((s) => s + 1), stages[step].seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  return (
    <DashboardCard
      icon="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5zM15 9h.01"
      title="Deploy me"
      description="A harmless pipeline that ends at my contact form."
    >
      <ol className={styles.stages}>
        {stages.map((stage, i) => {
          const state = done || step > i ? "done" : step === i ? "run" : "wait";
          return (
            <li key={stage.name} className={styles.stage} data-state={state}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.name}>{stage.name}</span>
              <span className={styles.time}>{state === "done" ? `${stage.seconds}s` : state === "run" ? "..." : ""}</span>
            </li>
          );
        })}
      </ol>
      <div className={styles.footer} aria-live="polite">
        {step === -1 && (
          <button type="button" className="btn btn-primary" onClick={() => setStep(0)}>
            Run the pipeline
          </button>
        )}
        {running && (
          <>
            <div className={styles.progress}>
              <span style={{ width: `${(step / stages.length) * 100}%` }} />
            </div>
            <span className={styles.note}>Deploying to production...</span>
          </>
        )}
        {done && (
          <>
            <span className={`${styles.note} ${styles.ok}`}>✓ Deployed in {total}s. Your contact form is live.</span>
            <div className={styles.actions}>
              <Link href={consoleViews.contact.href} className="btn btn-primary">
                Open contact form
              </Link>
              <button type="button" className="btn btn-ghost" onClick={() => setStep(0)} aria-label="Run the pipeline again">
                ↻
              </button>
            </div>
          </>
        )}
      </div>
    </DashboardCard>
  );
}
