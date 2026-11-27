"use client";

import { useState } from "react";
import { articles, articleTopics, type ArticleTopic } from "@/data/articles";
import { formatDay } from "@/lib/format";
import styles from "./WritingList.module.css";

/** Articles with topic filters. */
export function WritingList() {
  const [topic, setTopic] = useState<ArticleTopic | "All">("All");
  const shown = topic === "All" ? articles : articles.filter((a) => a.topic === topic);
  const filters = ["All", ...articleTopics.filter((t) => articles.some((a) => a.topic === t))] as const;

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter by topic">
        {filters.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {t === "All" ? `All (${articles.length})` : t}
          </button>
        ))}
      </div>
      <ul className={`glass ${styles.list}`}>
        {shown.map((a) => (
          <li key={a.url}>
            <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.row}>
              <time dateTime={a.date} className={styles.date}>
                {formatDay(a.date)}
              </time>
              <span className={styles.title}>{a.title}</span>
              <span className={styles.topic}>{a.topic} →</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
