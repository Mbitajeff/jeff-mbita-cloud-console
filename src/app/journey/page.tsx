import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceHeader } from "@/components/ExperienceHeader";
import { Chapter } from "@/components/journey/Chapter";
import { JourneyIntro } from "@/components/journey/JourneyIntro";
import { JourneySide } from "@/components/journey/JourneySide";
import { chapters } from "@/data/journey";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "My Journey | Jeff Mbita",
  description: "From control systems to cloud systems: my path from power grids to AWS, in date order.",
};

export default function JourneyPage() {
  return (
    <>
      <ExperienceHeader name="Journey">
        <span className={styles.readTime}>2 minute read</span>
      </ExperienceHeader>
      <main id="main" className={styles.wrap}>
        <JourneySide />
        <div className={styles.list}>
          <JourneyIntro />
          {chapters.map((chapter) => (
            <Chapter key={chapter.id} chapter={chapter} />
          ))}
          <div className={styles.end}>
            <p className={styles.endText}>That&apos;s the story so far.</p>
            <div className={styles.actions}>
              <Link href="/cv#contact" className={`${styles.button} ${styles.primary}`}>
                Contact me
              </Link>
              <Link href="/cv" className={`${styles.button} ${styles.ghost}`}>
                See the full CV
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
