import Image from "next/image";
import { allCertifications, certificationGroups, hasIssuerVerification, verifyLabel, type Certification } from "@/data/certifications";
import { formatMonth } from "@/lib/format";
import { CvSection } from "./CvSection";
import styles from "./Certifications.module.css";

function CertCard({ cert }: { cert: Certification }) {
  return (
    <li>
      <a href={cert.url} target="_blank" rel="noopener noreferrer" className={styles.card}>
        {cert.image ? (
          <Image src={cert.image} alt="" width={52} height={52} className={styles.badge} />
        ) : (
          <span className={styles.mark} aria-hidden="true">
            {cert.mark}
          </span>
        )}
        <span className={styles.text}>
          <span className={styles.name}>{cert.name}</span>
          <span className={styles.meta}>
            {cert.issuer} · {formatMonth(cert.date, true)}
            {cert.validUntil && `, valid to ${formatMonth(cert.validUntil, true)}`}
          </span>
          <span className={hasIssuerVerification(cert.url) ? styles.verify : styles.listed}>{verifyLabel(cert.url)} ↗</span>
        </span>
      </a>
    </li>
  );
}

export function Certifications() {
  return (
    <CvSection id="certifications" title="Certifications">
      <p className={styles.intro}>
        {allCertifications.length} credentials. Each one links to the issuer&apos;s page so you can verify it.
      </p>
      {certificationGroups.map((group) => (
        <details key={group.label} className={styles.group} open={!group.collapsed}>
          <summary className={styles.summary}>
            <span className={styles.chevron} aria-hidden="true">
              ›
            </span>
            {group.label}
            <span className={styles.count}>{group.items.length}</span>
          </summary>
          <ul className={styles.grid}>
            {group.items.map((cert) => (
              <CertCard key={cert.name} cert={cert} />
            ))}
          </ul>
        </details>
      ))}
    </CvSection>
  );
}
