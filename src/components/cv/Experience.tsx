import { jobs } from "@/data/experience";
import { formatPeriod } from "@/lib/format";
import { CvSection } from "./CvSection";
import styles from "./Experience.module.css";

export function Experience() {
  return (
    <CvSection id="experience" title="Experience">
      <ol className={styles.timeline}>
        {jobs.map((job) => (
          <li key={`${job.company}-${job.start}`} className={styles.item}>
            <p className={styles.when}>
              <time dateTime={job.start}>{formatPeriod(job.start, job.end)}</time>
            </p>
            <div className={styles.body}>
              <h3 className={styles.title}>{job.title}</h3>
              <p className={styles.org}>
                {job.company}
                {job.context && ` · ${job.context}`}
              </p>
              <ul className={styles.points}>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </CvSection>
  );
}
