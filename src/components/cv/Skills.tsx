import { skills } from "@/data/skills";
import { CvSection } from "./CvSection";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <CvSection id="skills" title="Skills">
      <dl className={styles.grid}>
        {skills.map((skill) => (
          <div key={skill.title} className={styles.item}>
            <dt className={styles.title}>{skill.title}</dt>
            <dd className={styles.text}>{skill.text}</dd>
          </div>
        ))}
      </dl>
    </CvSection>
  );
}
