"use client";

import { useEffect, useState } from "react";
import { chapters } from "@/data/journey";
import { unlock } from "@/lib/achievements";
import styles from "./JourneyNav.module.css";

/** How far down the viewport a chapter must reach to count as the one being read. */
const READING_LINE = 0.35;

function findActiveChapter(): string {
  const line = window.innerHeight * READING_LINE;
  let active: string = chapters[0].id;
  for (const chapter of chapters) {
    const el = document.getElementById(chapter.id);
    if (el && el.getBoundingClientRect().top <= line) active = chapter.id;
  }
  return active;
}

/** The chapter index beside the story. The chapter being read is highlighted. */
export function JourneyNav() {
  const [active, setActive] = useState<string>(chapters[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(findActiveChapter()));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Storyteller: reached the last chapter.
  useEffect(() => {
    if (active === chapters[chapters.length - 1].id) unlock("storyteller");
  }, [active]);

  // Mark the chapter itself too, so its year lights up.
  useEffect(() => {
    const el = document.getElementById(active);
    el?.setAttribute("aria-current", "step");
    return () => el?.removeAttribute("aria-current");
  }, [active]);

  return (
    <nav aria-label="Journey chapters" className={styles.nav}>
      {chapters.map((chapter) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          className={styles.item}
          aria-current={active === chapter.id ? "location" : undefined}
        >
          <span className={styles.line} aria-hidden="true" />
          <span className={styles.year}>{chapter.year}</span>
          <span className={styles.title}>{chapter.title}</span>
        </a>
      ))}
    </nav>
  );
}
