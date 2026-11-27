import Link from "next/link";
import styles from "./ExperienceCards.module.css";

const cards = [
  {
    href: "/cv",
    title: "Classic CV",
    tag: "For recruiters",
    text: "Want the professional overview? My experience, certifications, skills and projects on one page.",
    icon: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  },
  {
    href: "/journey",
    title: "My Journey",
    text: "Curious about my story? From control engineering and Kenya Power to cloud architecture.",
    icon: "M4 5a2 2 0 0 1 2-2h6v18H6a2 2 0 0 1-2-2zM12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6",
  },
  {
    href: "/console",
    title: "AWS Console",
    text: "Prefer exploring? Certificates, architectures and projects in an interactive cloud console.",
    icon: "M6 17a4 4 0 0 1 .5-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 17z",
  },
  {
    href: "/terminal",
    title: "Terminal",
    text: "Love the command line? Explore with commands, and handle a live AI agent incident.",
    icon: "M4 17l6-5-6-5M12 19h8",
  },
] as const;

export function ExperienceCards() {
  return (
    <section className={styles.section} aria-labelledby="choose-heading">
      <h2 id="choose-heading" className={styles.heading}>
        Choose an experience
      </h2>
      <div className={styles.grid}>
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className={`glass glass-interactive ${styles.card}`}>
            <span className={styles.icon} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d={c.icon} />
              </svg>
            </span>
            <span className={styles.body}>
              <span className={styles.title}>
                {c.title}
                {"tag" in c && <span className={styles.tag}>{c.tag}</span>}
              </span>
              <span className={styles.text}>{c.text}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
