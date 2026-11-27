import type { Metadata } from "next";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { milestones, type MilestoneIcon } from "@/data/milestones";
import { formatMonth } from "@/lib/format";
import views from "../views.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Milestones" };

const icons: Record<MilestoneIcon, string> = {
  rocket: "M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5zM15 9h.01",
  cert: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8",
  award: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3",
  job: "M4 7h16v12H4zM9 7V5h6v2M4 12h16",
  pen: "M4 20h4L19 9l-4-4L4 16z",
  team: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 20a6 6 0 0 0-3-5.2",
  grad: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
};

export default function MilestonesPage() {
  return (
    <>
      <ConsolePageHeader title="Milestones" subtitle={`${milestones.length} career milestones, newest first`} />
      <ol className={views.grid3}>
        {milestones.map((m) => (
          <li key={m.title} className={`glass ${views.item} ${styles.card}`} data-tone={m.tone}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
              <path d={icons[m.icon]} />
            </svg>
            <span className={views.meta}>{formatMonth(m.date)}</span>
            <h2 className={views.h2}>{m.title}</h2>
            <p className={views.text}>{m.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
