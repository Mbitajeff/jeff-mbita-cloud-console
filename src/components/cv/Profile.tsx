import Image from "next/image";
import { profile } from "@/data/profile";
import { site } from "@/lib/site";
import styles from "./Profile.module.css";

export function Profile() {
  const [first, last] = site.name.split(" ");
  return (
    <section id="profile" className={styles.profile} aria-labelledby="profile-name">
      <div className={styles.text}>
        <p className={styles.eyebrow}>Professional profile</p>
        <h1 id="profile-name" className={styles.name}>
          {first} <em>{last}</em>
        </h1>
        <p className={styles.role}>
          {profile.roles.primary} · {profile.roles.secondary} at <strong>{profile.roles.company}</strong>
        </p>
        <p className={styles.summary}>{profile.cvSummary}</p>
        <p className={styles.actions}>
          <a href="#contact">Get in touch ↓</a>
          <a href={site.links.resume} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
            Download resume ↗
          </a>
        </p>
      </div>
      <div className={`glass ${styles.portrait}`}>
        <Image src={site.photo} alt={`${site.name}, professional portrait`} width={188} height={188} priority />
      </div>
    </section>
  );
}
