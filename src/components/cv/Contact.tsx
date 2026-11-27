import { site } from "@/lib/site";
import styles from "./Contact.module.css";

const elsewhere = [
  { label: "LinkedIn", url: site.links.linkedin },
  { label: "GitHub", url: site.links.github },
  { label: "Medium", url: site.links.medium },
  { label: "Resume (PDF)", url: site.links.resume },
];

export function Contact() {
  return (
    <>
      <section id="contact" className={styles.section} aria-labelledby="contact-title">
        <div className={styles.lead}>
          <h2 id="contact-title" className={styles.title}>
            Contact
          </h2>
          <p className={styles.where}>
            {site.location} · {site.availability}
          </p>
          <div className={styles.actions}>
            <a href={`mailto:${site.email}`} className={`${styles.button} ${styles.primary}`}>
              Email me
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={`${styles.button} ${styles.secondary}`}>
              Contact me on LinkedIn ↗
            </a>
          </div>
        </div>
        <ul className={styles.links} aria-label="Find me elsewhere">
          {elsewhere.map((link) => (
            <li key={link.label}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <footer className={styles.footer}>
        <span>{site.name}</span>
        <a href="#top" className={styles.top}>
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
