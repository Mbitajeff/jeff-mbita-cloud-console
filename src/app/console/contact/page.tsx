import type { Metadata } from "next";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { ContactForm } from "@/components/console/ContactForm";
import { consoleExternal } from "@/lib/consoleNav";
import { site } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <ConsolePageHeader
        title="Contact"
        subtitle={`Open to cloud architecture, cloud security and data roles. Remote, hybrid or on-site in ${site.location.split(",")[0]}.`}
      />
      <section className={`glass card ${styles.card}`} aria-label="Send a message">
        <ContactForm />
      </section>
      <div className={styles.links}>
        {consoleExternal.map((link) => (
          <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="chip">
            {link.label} ↗
          </a>
        ))}
      </div>
    </>
  );
}
