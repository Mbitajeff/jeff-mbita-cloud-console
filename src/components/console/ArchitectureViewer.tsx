"use client";

import { useEffect, useState } from "react";
import { architectures } from "@/data/architectures";
import type { ArchitectureId } from "@/data/projects";
import { icons } from "@/lib/icons";
import styles from "./ArchitectureViewer.module.css";

/** Time each hop stays lit while a request travels through the diagram. */
const HOP_MS = 750;

/** One project's architecture as a line of services, with a guided request walkthrough. */
export function ArchitectureViewer({ initial }: { initial: ArchitectureId }) {
  const [id, setId] = useState<ArchitectureId>(initial);
  const [picked, setPicked] = useState(0);
  // -1 idle; 0..n-1 the hop being served; n finished
  const [hop, setHop] = useState(-1);

  const arch = architectures.find((a) => a.id === id) ?? architectures[0];
  const n = arch.nodes.length;
  const tracing = hop >= 0 && hop < n;
  const served = hop === n;

  useEffect(() => {
    if (!tracing) return;
    const timer = window.setTimeout(() => setHop((h) => h + 1), HOP_MS);
    return () => window.clearTimeout(timer);
  }, [tracing, hop]);

  const select = (next: ArchitectureId) => {
    setId(next);
    setPicked(0);
    setHop(-1);
  };

  const detail = arch.nodes[tracing ? hop : picked];
  const step = tracing
    ? `Request in flight · step ${hop + 1} of ${n}`
    : served
      ? `✓ Request served · ${n} hops`
      : "Select a service, or send a request";

  const stateOf = (i: number) => {
    if (tracing && hop === i) return "lit";
    if (served || (tracing && hop > i)) return "done";
    if (!tracing && picked === i) return "picked";
    return "";
  };

  return (
    <section className={`glass ${styles.card}`} aria-label="Project architecture">
      <div className={styles.tabs} role="group" aria-label="Choose a project">
        {architectures.map((a) => (
          <button key={a.id} type="button" className="chip" aria-pressed={a.id === id} onClick={() => select(a.id)}>
            {a.label}
          </button>
        ))}
      </div>

      <ol className={styles.flow} aria-label={`${arch.label}, in request order`}>
        {arch.nodes.map((node, i) => (
          <li key={node.name} className={styles.step}>
            <button
              type="button"
              className={styles.node}
              data-state={stateOf(i)}
              onClick={() => {
                setPicked(i);
                setHop(-1);
              }}
              aria-label={`${node.name}: ${node.kind}`}
              aria-current={stateOf(i) === "picked" || stateOf(i) === "lit" ? "step" : undefined}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d={icons[node.icon]} />
              </svg>
              <span>{node.name}</span>
            </button>
            {i < n - 1 && <span className={styles.link} data-state={served || (tracing && hop > i) ? "on" : tracing && hop === i ? "go" : ""} aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <div className={styles.detail} aria-live="polite">
        <div className={styles.detailTop}>
          <span className={styles.kind}>{detail.kind}</span>
          <span className={styles.stepText}>{step}</span>
        </div>
        <p className={styles.text}>
          <strong>{detail.name}.</strong> {detail.text}
        </p>
        <div className={styles.ticks} aria-hidden="true">
          {arch.nodes.map((node, i) => (
            <span key={node.name} data-state={stateOf(i)} />
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <button type="button" className="btn btn-primary" onClick={() => setHop(0)} disabled={tracing}>
          {tracing ? "Request in flight..." : served ? "Send another request" : "Send a request"}
        </button>
        <a href={arch.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          View on GitHub ↗
        </a>
        <span className={styles.metric}>{arch.metric}</span>
      </div>
    </section>
  );
}
