import type { Metadata } from "next";
import Image from "next/image";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { CredentialTracker } from "@/components/console/CredentialTracker";
import { allCertifications, certificationGroups, hasIssuerVerification } from "@/data/certifications";
import { formatMonth } from "@/lib/format";
import views from "../views.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Certificates" };

export default function CertificatesPage() {
  return (
    <>
      <CredentialTracker />
      <ConsolePageHeader title="Certificates" subtitle={`${allCertifications.length} credentials. Select one to verify it.`} />
      {certificationGroups.map((group) => (
        <details key={group.label} className={views.group} open={!group.collapsed}>
          <summary>
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={views.chevron}>
              <path d="M9 6l6 6-6 6" />
            </svg>
            {group.label}
            <span className={views.count}>{group.items.length}</span>
          </summary>
          <ul className={styles.grid}>
            {group.items.map((cert) => {
              const verified = hasIssuerVerification(cert.url);
              return (
                <li key={cert.name}>
                  <a href={cert.url} target="_blank" rel="noopener noreferrer" className={`glass ${styles.card}`} data-credential>
                    {cert.image ? (
                      <Image src={cert.image} alt="" width={64} height={64} className={styles.badge} />
                    ) : (
                      <span className={styles.mark} aria-hidden="true">
                        {cert.mark}
                      </span>
                    )}
                    <span className={styles.name}>{cert.name}</span>
                    <span className={styles.issuer}>
                      {cert.issuer} · {formatMonth(cert.date, true)}
                      {cert.validUntil && ` · valid to ${formatMonth(cert.validUntil, true)}`}
                    </span>
                    <span className={verified ? styles.verified : styles.listed}>{verified ? "✓ Verifiable" : "Listed on LinkedIn"}</span>
                    <span className={styles.cta}>{verified ? "View credential" : "View on LinkedIn"} →</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </>
  );
}
