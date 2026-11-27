"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { unlock } from "@/lib/achievements";
import { banner, commandWords, deploySteps, incident, run, type IncidentState, type Line } from "@/lib/terminal";
import styles from "./Terminal.module.css";

const PROMPT = "jeff@mbita:~$";

/** An interactive terminal. All commands run in the browser; nothing is sent anywhere. */
export function Terminal() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>(banner);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const [incidentState, setIncidentState] = useState<IncidentState>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const print = (more: Line[]) => setLines((l) => [...l, ...more]);

  // Keep the newest output in view.
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  // Stop pending output when leaving the page.
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));

  const submit = () => {
    const command = input;
    setInput("");
    setCursor(null);
    if (command.trim()) setHistory((h) => [...h, command]);
    print([{ text: `${PROMPT} ${command}`, tone: "prompt" }]);

    const { lines: out, effect } = run(command);
    print(out);
    if (!effect) return;

    switch (effect.kind) {
      case "clear":
        setLines([]);
        break;
      case "navigate":
        later(400, () => router.push(effect.href));
        break;
      case "unlock-sudo":
        unlock("least_priv");
        break;
      case "deploy":
        setBusy(true);
        deploySteps.forEach((step, i) => later(450 * (i + 1), () => print([{ text: `  [DONE] ${step}`, tone: "ok" }])));
        later(450 * (deploySteps.length + 1), () => {
          print([{ text: "Deployment complete. Run contact to finish.", tone: "warn" }]);
          unlock("deployer");
          setBusy(false);
        });
        break;
      case "incident": {
        const result = incident(incidentState, effect.action);
        setIncidentState(result.state);
        print(result.lines);
        if (result.resolved) unlock("incident");
        break;
      }
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!busy) submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setInput("");
      } else {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const prefix = input.replace(/^jm\s+/i, "").toLowerCase();
      if (!prefix || prefix.includes(" ")) return;
      const matches = commandWords.filter((w) => w.startsWith(prefix));
      if (matches.length === 1) setInput(`${matches[0]} `);
      else if (matches.length > 1) print([{ text: matches.join("  "), tone: "plain" }]);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <section className={styles.window} aria-label="Terminal">
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.red} />
        <span className={styles.yellow} />
        <span className={styles.green} />
        <span className={styles.title}>jeff@mbita: ~</span>
      </div>
      {/* Clicking anywhere in the output focuses the prompt, like a real terminal. */}
      <div className={styles.screen} onClick={() => inputRef.current?.focus()} role="presentation">
        <div role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((line, i) => (
            <div key={i} className={styles.line} data-tone={line.tone}>
              {line.text || " "}
            </div>
          ))}
        </div>
        <label className={styles.inputRow}>
          <span className={styles.prompt} aria-hidden="true">
            {PROMPT}
          </span>
          <span className={styles.srOnly}>Command</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            className={styles.input}
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-describedby="terminal-hint"
          />
        </label>
        <div ref={endRef} />
      </div>
      <p id="terminal-hint" className={styles.hint}>
        Type <kbd>help</kbd> and press Enter. <kbd>Tab</kbd> completes, <kbd>↑</kbd> <kbd>↓</kbd> recall history, <kbd>Ctrl</kbd>+<kbd>L</kbd> clears.
      </p>
    </section>
  );
}
