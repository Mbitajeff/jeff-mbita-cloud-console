import Image from "next/image";
import type { ChapterMedia } from "@/data/journey";
import styles from "./FilmCard.module.css";

type Film = Extract<ChapterMedia, { kind: "film" }>;

/** Two stills from the film. Both open it on the publisher's site, where it plays. */
export function FilmCard({ film, title, caption }: { film: Film; title: string; caption?: string }) {
  return (
    <>
      <div className={styles.film}>
        <a
          href={film.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.video}
          aria-label={`Watch ${title}, a ${film.length} film by ${film.credit}, on their website`}
        >
          <Image src={film.poster.src} alt={film.poster.alt} fill sizes="(max-width: 980px) 90vw, 480px" className={styles.poster} />
          <span className={styles.play} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
          <span className={styles.meta}>
            <span>{film.credit}</span>
            <span className={styles.length}>{film.length}</span>
          </span>
        </a>
        <a href={film.url} target="_blank" rel="noopener noreferrer" className={`${styles.video} ${styles.still}`} aria-label={`Open ${title} on the publisher's website`}>
          <Image src={film.still.src} alt={film.still.alt} fill sizes="260px" className={styles.stillImage} />
          <span className={`${styles.meta} ${styles.stillMeta}`}>{title}</span>
        </a>
      </div>
      {caption && (
        <a href={film.url} target="_blank" rel="noopener noreferrer" className={styles.caption}>
          {caption} ↗
        </a>
      )}
    </>
  );
}
