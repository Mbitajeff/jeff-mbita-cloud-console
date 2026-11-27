import Link from "next/link";
import { cloudCertificationCount } from "@/data/certifications";
import { milestones } from "@/data/milestones";
import { projects } from "@/data/projects";
import { consoleViews } from "@/lib/consoleNav";
import styles from "./StatCards.module.css";

/** The four headline numbers on the Dashboard. Each one opens the page behind it. */
const stats = [
  { value: String(cloudCertificationCount), label: "Cloud certifications", link: "View credentials", href: consoleViews.certificates.href },
  { value: String(projects.length), label: "Featured projects", link: "View projects", href: consoleViews.projects.href },
  { value: "Jan 2024", label: "Started on AWS", link: "See the journey", href: "/journey" },
  { value: String(milestones.length), label: "Career milestones", link: "View timeline", href: consoleViews.milestones.href },
];

export function StatCards() {
  return (
    <ul className={styles.grid}>
      {stats.map((stat) => (
        <li key={stat.label}>
          <Link href={stat.href} className={`glass glass-interactive ${styles.card}`}>
            <span className={styles.label}>{stat.label}</span>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.link}>
              {stat.link} <span aria-hidden="true">→</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
