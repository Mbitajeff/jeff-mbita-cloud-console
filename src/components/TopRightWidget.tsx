import { ExperienceMenu } from "./ExperienceMenu";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./TopRightWidget.module.css";

/** Fixed controls shown on every experience: theme and experience switcher. */
export function TopRightWidget() {
  return (
    <div className={styles.widget}>
      <ThemeToggle />
      <ExperienceMenu />
    </div>
  );
}
