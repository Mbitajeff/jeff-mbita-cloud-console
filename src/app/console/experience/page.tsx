import type { Metadata } from "next";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { education, jobs } from "@/data/experience";
import { formatPeriod } from "@/lib/format";
import views from "../views.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Experience" };

/** Bullets shown before "Show more". */
const VISIBLE = 2;

export default function ExperiencePage() {
  return (
    <>
      <ConsolePageHeader title="Experience" subtitle="Professional journey" />
      <ol className={styles.jobs}>
        {jobs.map((job) => {
          const top = job.points.slice(0, VISIBLE);
          const more = job.points.slice(VISIBLE);
          return (
            <li key={`${job.company}-${job.start}`} className={`glass ${views.item}`}>
              <span className={views.meta}>{formatPeriod(job.start, job.end, true)}</span>
              <div>
                <h2 className={styles.title}>{job.title}</h2>
                <span className={styles.org}>
                  {job.company}
                  {job.context && ` · ${job.context}`}
                </span>
              </div>
              <ul className={views.bullets}>
                {top.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {more.length > 0 && (
                <details className={styles.more}>
                  <summary>
                    <span className={styles.open}>Show {more.length} more</span>
                    <span className={styles.close}>Show less</span>
                  </summary>
                  <ul className={views.bullets}>
                    {more.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          );
        })}
      </ol>
      <details className={views.group}>
        <summary>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={views.chevron}>
            <path d="M9 6l6 6-6 6" />
          </svg>
          Education
          <span className={views.count}>{education.length}</span>
        </summary>
        <ul className={views.grid2}>
          {education.map((e) => (
            <li key={e.title} className={`glass ${views.item}`}>
              <span className={views.meta}>{formatPeriod(e.start, e.end, true)}</span>
              <span className={styles.eduTitle}>{e.title}</span>
              <span className={styles.org}>{e.institution}</span>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
