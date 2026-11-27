"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./ContactForm.module.css";

/**
 * Writes the email for the visitor and opens it in their own mail app.
 * Nothing is sent from or stored on this site.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const body = message + (name ? `\n\n${name}` : "");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject || "Hello Jeff")}&body=${encodeURIComponent(body)}`;

  return (
    <div className={styles.form}>
      <label className={styles.field}>
        Name
        <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" />
      </label>
      <label className={styles.field}>
        Subject
        <input className={styles.input} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Role, project or question" />
      </label>
      <label className={styles.field}>
        Message
        <textarea className={styles.input} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" />
      </label>
      <div className={styles.send}>
        <a href={mailto} className="btn btn-primary">
          Send message
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" className={styles.plane}>
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
          </svg>
        </a>
        <span className={styles.note}>Opens your email app addressed to {site.email}. Nothing is stored on this site.</span>
      </div>
    </div>
  );
}
