import { education } from "@/data/experience";
import { formatPeriod } from "@/lib/format";
import { CvSection } from "./CvSection";
import styles from "./Education.module.css";

export function Education() {
  return (
    <CvSection id="education" title="Education">
      <ul className={styles.list}>
        {education.map((e) => (
          <li key={e.title} className={styles.item}>
            <div>
              <h3 className={styles.title}>{e.title}</h3>
              <p className={styles.institution}>{e.institution}</p>
            </div>
            <p className={styles.when}>
              <time dateTime={e.start}>{formatPeriod(e.start, e.end, true)}</time>
            </p>
          </li>
        ))}
      </ul>
    </CvSection>
  );
}
