"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { builderIcons, builderServices, builderTemplates, type BuilderService } from "@/data/builder";
import { unlock } from "@/lib/achievements";
import { connect, reviewDesign, type Feedback, type Link } from "@/lib/builder";
import { icons } from "@/lib/icons";
import styles from "./ArchitectureBuilder.module.css";

/** Canvas height in pixels. Positions are x in percent of the width, y in pixels. */
const HEIGHT = 320;
type Pos = { x: number; y: number };

/** Where new services land, in reading order, skipping occupied spots. */
const SLOTS: Pos[] = [60, 160, 260].flatMap((y) => [14, 38, 62, 86].map((x) => ({ x, y })));

function freeSlot(placed: BuilderService[], pos: Partial<Record<BuilderService, Pos>>): Pos {
  const used = placed.map((s) => pos[s]).filter((p): p is Pos => !!p);
  return SLOTS.find((slot) => !used.some((u) => Math.abs(u.x - slot.x) < 6 && Math.abs(u.y - slot.y) < 30)) ?? { x: 50, y: HEIGHT / 2 };
}

function curve(a: Pos, b: Pos): string {
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
}

/** "Build your own architecture": add services, connect them and get reviewed like a real design. */
export function ArchitectureBuilder() {
  const [placed, setPlaced] = useState<BuilderService[]>([]);
  const [pos, setPos] = useState<Partial<Record<BuilderService, Pos>>>({});
  const [links, setLinks] = useState<Link[]>([]);
  const [selected, setSelected] = useState<BuilderService | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [dragging, setDragging] = useState<BuilderService | null>(null);
  const [moving, setMoving] = useState(false);

  const canvas = useRef<HTMLDivElement>(null);
  const drag = useRef<{ svc: BuilderService; startX: number; startY: number; from: Pos; moved: boolean } | null>(null);
  const justDragged = useRef(false);

  const checks = reviewDesign(placed, links);
  const score = checks.filter((c) => c.ok).length;
  const ring = 2 * Math.PI * 15.5;

  useEffect(() => {
    if (score === 6) unlock("architect");
  }, [score]);

  // Dragging follows the pointer anywhere on the page until it is released.
  useEffect(() => {
    if (!dragging) return;
    const move = (e: globalThis.PointerEvent) => {
      const d = drag.current;
      const rect = canvas.current?.getBoundingClientRect();
      if (!d || !rect) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
      if (!d.moved) setMoving(true);
      d.moved = true;
      const x = Math.max(8, Math.min(92, d.from.x + (dx / rect.width) * 100));
      const y = Math.max(26, Math.min(HEIGHT - 26, d.from.y + dy));
      setPos((p) => ({ ...p, [d.svc]: { x: Math.round(x * 10) / 10, y: Math.round(y) } }));
    };
    const up = () => {
      if (drag.current?.moved) {
        justDragged.current = true;
        window.setTimeout(() => (justDragged.current = false), 50);
      }
      drag.current = null;
      setDragging(null);
      setMoving(false);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging]);

  const startDrag = (svc: BuilderService) => (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("[data-remove]")) return;
    drag.current = { svc, startX: e.clientX, startY: e.clientY, from: pos[svc] ?? { x: 50, y: HEIGHT / 2 }, moved: false };
    setDragging(svc);
  };

  const add = (svc: BuilderService) => {
    if (placed.includes(svc)) {
      setFeedback({ kind: "info", text: `${svc} is already on the canvas.` });
      return;
    }
    setPos((p) => ({ ...p, [svc]: freeSlot(placed, p) }));
    setPlaced([...placed, svc]);
    setFeedback({ kind: "info", text: `Added ${svc}. Tap it, then tap another service to connect them.` });
  };

  const remove = (svc: BuilderService) => {
    setPlaced(placed.filter((s) => s !== svc));
    setLinks(links.filter(([a, b]) => a !== svc && b !== svc));
    if (selected === svc) setSelected(null);
    setFeedback({ kind: "info", text: `Removed ${svc}.` });
  };

  const pick = (svc: BuilderService) => {
    if (justDragged.current) return;
    if (!selected) {
      setSelected(svc);
      setFeedback({ kind: "info", text: `${svc} selected. Tap another service to connect it.` });
    } else if (selected === svc) {
      setSelected(null);
      setFeedback({ kind: "info", text: "Selection cleared." });
    } else {
      const result = connect(links, selected, svc);
      setLinks(result.links);
      setFeedback(result.feedback);
      setSelected(null);
    }
  };

  const loadTemplate = (index: number) => {
    const t = builderTemplates[index];
    setPlaced(t.services.map((s) => s.name));
    setPos(Object.fromEntries(t.services.map((s) => [s.name, { x: s.x, y: s.y }])));
    setLinks(t.links);
    setSelected(null);
    setFeedback({ kind: "ok", text: "Loaded. Drag services to rearrange, or remove one to see the score react." });
  };

  const clear = () => {
    setPlaced([]);
    setLinks([]);
    setSelected(null);
    setFeedback(null);
  };

  const shown: Feedback =
    feedback ??
    (placed.length
      ? { kind: "info", text: `${placed.length} services, ${links.length} connections. Tap two services to connect them.` }
      : { kind: "info", text: "Tip: start from a template to see a complete design in one tap." });

  const at = (s: BuilderService) => pos[s] ?? { x: 50, y: HEIGHT / 2 };
  const paths = links.filter(([a, b]) => placed.includes(a) && placed.includes(b)).map(([a, b]) => curve(at(a), at(b)));

  return (
    <section className={`glass ${styles.card}`} aria-labelledby="builder-title">
      <div className={styles.head}>
        <div>
          <h2 id="builder-title" className={styles.title}>
            Build your own architecture
          </h2>
          <p className={styles.description}>Add services, tap two to connect them and drag to arrange. Each link is checked like a real reviewer would.</p>
        </div>
        <div className={styles.score} data-full={score === 6} role="img" aria-label={`Well-Architected score: ${score} of 6`}>
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="15.5" className={styles.ringBg} />
            {score > 0 && <circle cx="18" cy="18" r="15.5" className={styles.ring} strokeDasharray={`${(score / 6) * ring} ${ring}`} />}
          </svg>
          <span aria-hidden="true">
            <strong>{score}</strong>/6
          </span>
          <em aria-hidden="true">Well-Architected</em>
        </div>
      </div>

      <div className={styles.row}>
        <span className={styles.rowLabel}>Start from</span>
        {builderTemplates.map((t, i) => (
          <button key={t.label} type="button" className="chip" onClick={() => loadTemplate(i)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.palette} role="group" aria-label="Add a service">
        {builderServices.map((svc) => (
          <button key={svc} type="button" className={styles.add} aria-pressed={placed.includes(svc)} onClick={() => add(svc)}>
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d={icons[builderIcons[svc]]} />
            </svg>
            {svc}
          </button>
        ))}
      </div>

      <div ref={canvas} className={styles.canvas} style={{ height: HEIGHT }}>
        <svg className={styles.lines} viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
          {paths.map((d, i) => (
            <path key={i} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {placed.map((svc) => {
          const p = at(svc);
          const isLinked = links.some(([a, b]) => a === svc || b === svc);
          return (
            <div
              key={svc}
              className={styles.node}
              data-state={selected === svc ? "selected" : isLinked ? "linked" : ""}
              data-dragging={dragging === svc && moving ? "true" : undefined}
              style={{ left: `${p.x}%`, top: p.y }}
              onPointerDown={startDrag(svc)}
            >
              <button type="button" className={styles.hit} onClick={() => pick(svc)} aria-pressed={selected === svc}>
                <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icons[builderIcons[svc]]} />
                </svg>
                {svc}
              </button>
              <button type="button" data-remove className={styles.remove} onClick={() => remove(svc)} aria-label={`Remove ${svc}`}>
                ×
              </button>
            </div>
          );
        })}
        {placed.length === 0 && (
          <div className={styles.empty}>
            <strong>Empty canvas.</strong>
            <span>Pick a starter above, or add services one by one.</span>
          </div>
        )}
      </div>

      <div className={styles.feedback} data-kind={shown.kind} role="status">
        <span className={styles.feedbackDot} aria-hidden="true" />
        {shown.text}
      </div>

      <ul className={styles.checks} aria-label="Design review">
        {checks.map((c) => (
          <li key={c.pillar} className={styles.check} data-ok={c.ok}>
            <span className={styles.checkIcon} aria-hidden="true">
              {c.ok ? "✓" : "·"}
            </span>
            <span>
              <strong>
                {c.pillar}
                <span className={styles.srOnly}>{c.ok ? ": passed." : ": not yet."}</span>
              </strong>
              {c.text}
            </span>
          </li>
        ))}
      </ul>

      <div>
        <button type="button" className="btn btn-ghost" onClick={clear} disabled={placed.length === 0}>
          Clear canvas
        </button>
      </div>
    </section>
  );
}
