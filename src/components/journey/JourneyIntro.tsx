import { GridGuardian } from "./GridGuardian";
import styles from "./Chapter.module.css";

/** The optional animated intro, shown before the first chapter. */
export function JourneyIntro() {
  return (
    <article id="intro" className={styles.item} aria-label="Animated intro">
      <div className={styles.year}>Intro</div>
      <div className={styles.body}>
        <GridGuardian />
      </div>
    </article>
  );
}
