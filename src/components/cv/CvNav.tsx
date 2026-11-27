import { cvSections } from "./sections";
import styles from "./CvNav.module.css";

export function CvNav() {
  return (
    <nav aria-label="CV sections" className={styles.nav}>
      {cvSections.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={styles.link}>
          {s.label}
        </a>
      ))}
    </nav>
  );
}
