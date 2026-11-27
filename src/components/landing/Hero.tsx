import Image from "next/image";
import { allCertifications } from "@/data/certifications";
import { profile } from "@/data/profile";
import { site } from "@/lib/site";
import styles from "./Hero.module.css";

const FEATURED = [
  "AWS Certified Solutions Architect - Professional",
  "AWS Certified Cloud Practitioner",
  "Kubernetes and Cloud Native Associate (KCNA)",
  "Google Cybersecurity Professional Certificate (v2)",
];

const featured = FEATURED.map((name) => {
  const cert = allCertifications.find((c) => c.name === name);
  if (!cert) throw new Error(`Featured certification not found: ${name}`);
  return cert;
});

export function Hero() {
  const [first, last] = site.name.split(" ");
  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.intro}>
        <h1 id="hero-name" className={styles.name}>
          {first} <em>{last}</em>
        </h1>
        <p className={styles.roles}>
          {profile.roles.primary} <span className={styles.and}>and</span> {profile.roles.secondary} at{" "}
          <strong>{profile.roles.company}</strong>
        </p>
        <p className={styles.tagline}>{site.tagline}</p>
        <p className={styles.lede}>{profile.landingIntro}</p>
      </div>
      <ul className={styles.featured} aria-label="Featured certifications">
        {featured.map((c) => (
          <li key={c.name}>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className={styles.cert}>
              {c.image ? (
                <Image src={c.image} alt="" width={40} height={40} className={styles.badge} />
              ) : (
                <span className={styles.mark}>{c.mark}</span>
              )}
              <span>{c.name.replace(" Certificate (v2)", "").replace(" (KCNA)", "")}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
