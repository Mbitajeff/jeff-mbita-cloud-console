import Image from "next/image";
import type { ChapterMedia as Media } from "@/data/journey";
import { verifyLabel } from "@/data/certifications";
import { FeedbackLoop } from "./FeedbackLoop";
import styles from "./ChapterMedia.module.css";

/** The picture, badge or numbers that go with a chapter. */
export function ChapterMedia({ media }: { media: Media }) {
  switch (media.kind) {
    case "diagram":
      return <FeedbackLoop />;

    case "photo":
      return (
        <Image
          src={media.image.src}
          alt={media.image.alt}
          width={media.image.width}
          height={media.image.height}
          sizes="(max-width: 980px) 90vw, 340px"
          className={styles.photo}
        />
      );

    case "photos":
      return (
        <div className={styles.pair}>
          {media.images.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 980px) 50vw, 400px"
              className={styles.pairPhoto}
            />
          ))}
        </div>
      );

    case "badge":
      return (
        <a href={media.url} target="_blank" rel="noopener noreferrer" className={styles.badge}>
          <Image src={media.src} alt="" width={56} height={56} className={styles.badgeImage} />
          <span>
            <strong className={styles.badgeLabel}>{media.label}</strong>
            <span className={styles.badgeVerify}>{verifyLabel(media.url)} ↗</span>
          </span>
        </a>
      );

    case "metrics":
      return (
        <dl className={styles.metrics}>
          {media.items.map((item) => (
            <div key={item.label}>
              <dt className={styles.metricLabel}>{item.label}</dt>
              <dd className={styles.metricValue}>{item.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "repo":
      return (
        <a href={media.url} target="_blank" rel="noopener noreferrer" className={styles.repo}>
          <span className={styles.repoMeta}>
            {media.version} · {media.license}
          </span>
          <span className={styles.repoName}>{media.name}</span>
          <span className={styles.repoText}>{media.text} ↗</span>
        </a>
      );

    // The film has its own component, FilmCard.
    default:
      return null;
  }
}
