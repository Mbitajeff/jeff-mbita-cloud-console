"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { unlock } from "@/lib/achievements";
import { searchCommands, type Command } from "@/lib/commands";
import { toggleTheme } from "@/lib/theme";
import styles from "./CommandPalette.module.css";

/** "Search or jump to..." in the Console header. Opens with the button, Ctrl+K or Cmd+K. */
export function CommandPalette() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = searchCommands(query);

  const open = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    input.current?.focus();
    unlock("power_user");
  };

  const close = () => dialog.current?.close();

  // Ctrl+K or Cmd+K anywhere in the Console.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Keep the highlighted result in view while moving with the arrow keys.
  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const run = (command: Command) => {
    close();
    if ("href" in command) router.push(command.href);
    else if ("url" in command) window.open(command.url, "_blank", "noopener,noreferrer");
    else if (command.action === "toggle-theme") toggleTheme();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      run(results[active]);
    }
  };

  return (
    <>
      <button type="button" className={styles.trigger} onClick={open} aria-haspopup="dialog" aria-label="Search and quick actions (Ctrl or Cmd + K)">
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={styles.searchIcon}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <span className={styles.triggerText}>Search or jump to...</span>
        <kbd className={styles.kbd}>⌘K</kbd>
      </button>

      <dialog
        ref={dialog}
        className={`glass-modal ${styles.dialog}`}
        aria-label="Command palette"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className={styles.field}>
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" className={styles.searchIcon}>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            className={styles.input}
            placeholder="Search pages, certificates, projects, skills, articles..."
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            aria-label="Search"
          />
          <kbd className={styles.kbd}>esc</kbd>
        </div>
        <ul id={listId} role="listbox" className={styles.list} aria-label="Results">
          {results.map((command, i) => (
            <li
              key={command.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className={styles.option}
              onMouseMove={() => setActive(i)}
              onClick={() => run(command)}
            >
              <span className={styles.type}>{command.type}</span>
              <span className={styles.text}>
                <span className={styles.label}>{command.label}</span>
                <span className={styles.hint}>{command.hint}</span>
              </span>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className={styles.empty}>No matches. Try &quot;kubernetes&quot;, &quot;terraform&quot; or &quot;security&quot;.</p>}
        <p className={styles.footer}>
          <span>
            <kbd className={styles.kbd}>↑</kbd> <kbd className={styles.kbd}>↓</kbd> to move
          </span>
          <span>
            <kbd className={styles.kbd}>enter</kbd> to open
          </span>
        </p>
      </dialog>
    </>
  );
}
