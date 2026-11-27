import { cloudCertificationCount } from "@/data/certifications";
import { journeyIntro } from "@/data/journey";
import { site } from "@/lib/site";
import Link from "next/link";
import { JourneyNav } from "./JourneyNav";
import styles from "./JourneySide.module.css";

const facts = [
  { value: String(cloudCertificationCount), label: "cloud certifications" },
  { value: "SA Pro", label: "AWS Solutions Architect" },
  { value: "2024", label: "building on AWS since" },
];

/** The sticky left column: the headline, quick facts, chapter index and calls to action. */
export function JourneySide() {
  return (
    <aside className={styles.side}>
      <span className={styles.eyebrow}>My journey</span>
      <h1 className={styles.title}>{journeyIntro.title}</h1>
      <p className={styles.lede}>{journeyIntro.lede}</p>
      <dl className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className={styles.factLabel}>{fact.label}</dt>
            <dd className={styles.factValue}>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <JourneyNav />
      <div className={styles.actions}>
        <Link href="/cv#contact" className={`${styles.button} ${styles.primary}`}>
          Contact me
        </Link>
        <a href={site.links.resume} target="_blank" rel="noopener noreferrer" className={`${styles.button} ${styles.ghost}`}>
          Download resume
        </a>
      </div>
    </aside>
  );
}
