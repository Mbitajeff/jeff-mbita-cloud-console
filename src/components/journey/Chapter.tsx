import type { Chapter as ChapterData } from "@/data/journey";
import { ChapterMedia } from "./ChapterMedia";
import { FilmCard } from "./FilmCard";
import styles from "./Chapter.module.css";

/** One chapter of the journey: the year on the left, the story on the right. */
export function Chapter({ chapter }: { chapter: ChapterData }) {
  return (
    <article id={chapter.id} className={styles.item} aria-labelledby={`${chapter.id}-title`}>
      <div className={styles.year}>{chapter.year}</div>
      <div className={styles.body}>
        <h2 id={`${chapter.id}-title`} className={styles.title}>
          {chapter.title}
        </h2>
        {chapter.paragraphs.map((p) => (
          <p key={p} className={styles.text}>
            {p}
          </p>
        ))}
        {chapter.media?.kind === "film" ? (
          <FilmCard film={chapter.media} title={chapter.title} caption={chapter.caption} />
        ) : (
          <>
            {chapter.media && <ChapterMedia media={chapter.media} />}
            {chapter.caption && <span className={styles.caption}>{chapter.caption}</span>}
          </>
        )}
      </div>
    </article>
  );
}
