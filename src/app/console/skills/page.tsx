import type { Metadata } from "next";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { skills } from "@/data/skills";
import styles from "../views.module.css";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <>
      <ConsolePageHeader title="Skills" subtitle="Core competencies" />
      <ul className={styles.grid3}>
        {skills.map((skill) => (
          <li key={skill.title} className={`glass ${styles.item}`}>
            <h2 className={styles.h2}>{skill.title}</h2>
            <p className={styles.text}>{skill.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
