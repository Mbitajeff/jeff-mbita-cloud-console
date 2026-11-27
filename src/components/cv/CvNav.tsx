"use client";

import { useEffect, useRef, useState } from "react";
import { cvSections } from "./sections";
import styles from "./CvNav.module.css";

/** How far below the top of the viewport a section must reach to count as the one being read. */
const READING_LINE = 0.3;

function findActiveSection(): string {
  const line = window.innerHeight * READING_LINE;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) return cvSections[cvSections.length - 1].id;

  let active: string = cvSections[0].id;
  for (const section of cvSections) {
    const el = document.getElementById(section.id);
    if (el && el.getBoundingClientRect().top <= line) active = section.id;
  }
  return active;
}

export function CvNav() {
  const [active, setActive] = useState<string>(cvSections[0].id);
  const navRef = useRef<HTMLElement>(null);

  // Track the section in view as the page scrolls.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(findActiveSection()));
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

  // On narrow screens the links scroll sideways: keep the active one visible.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return;
    const left = link.offsetLeft - nav.offsetLeft;
    if (left < nav.scrollLeft || left + link.offsetWidth > nav.scrollLeft + nav.clientWidth) {
      nav.scrollTo({ left: left - 12, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav ref={navRef} aria-label="CV sections" className={styles.nav}>
      {cvSections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          data-id={s.id}
          className={styles.link}
          aria-current={active === s.id ? "location" : undefined}
        >
          {s.label}
        </a>
      ))}
    </nav>
  );
}
