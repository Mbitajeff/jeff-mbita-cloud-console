import { getGitHubSnapshot } from "@/lib/github";
import { timeAgo } from "@/lib/format";
import { site } from "@/lib/site";
import { DashboardCard } from "./DashboardCard";
import styles from "./GitHubCard.module.css";

const ICON =
  "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21";

/** Live numbers from GitHub, refreshed at most once an hour. */
export async function GitHubCard() {
  const gh = await getGitHubSnapshot();

  if (!gh) {
    return (
      <DashboardCard icon={ICON} title="GitHub" description="Live data is unavailable right now.">
        <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-blue">
          Open my GitHub profile ↗
        </a>
      </DashboardCard>
    );
  }

  const totalLang = gh.languages.reduce((n, l) => n + l.repos, 0);
  const langLabel = `Top languages: ${gh.languages.map((l) => `${l.name} ${l.repos} repos`).join(", ")}`;

  return (
    <DashboardCard icon={ICON} title="GitHub" description="Live from GitHub, refreshed every hour">
      <div className={styles.stats}>
        <a href={`${site.links.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          <strong>{gh.publicRepos}</strong>
          <span>public repos</span>
        </a>
        <a href={`${site.links.github}?tab=followers`} target="_blank" rel="noopener noreferrer">
          <strong>{gh.followers}</strong>
          <span>followers</span>
        </a>
        <a href={site.links.github} target="_blank" rel="noopener noreferrer">
          <strong>{gh.since}</strong>
          <span>on GitHub since</span>
        </a>
      </div>
      {gh.languages.length > 0 && (
        <div>
          <div className={styles.bar} role="img" aria-label={langLabel}>
            {gh.languages.map((l, i) => (
              <span key={l.name} style={{ flexGrow: l.repos, opacity: [1, 0.72, 0.52, 0.36, 0.24][i] }} title={`${l.name}: ${l.repos} repos`} />
            ))}
          </div>
          <div className={styles.legend} aria-hidden="true">
            {gh.languages.map((l, i) => (
              <span key={l.name}>
                <i style={{ opacity: [1, 0.72, 0.52, 0.36, 0.24][i] }} />
                {l.name} {Math.round((l.repos / totalLang) * 100)}%
              </span>
            ))}
          </div>
        </div>
      )}
      <ul className={styles.recent} aria-label="Recently updated repositories">
        {gh.recent.map((r) => (
          <li key={r.name}>
            <a href={r.url} target="_blank" rel="noopener noreferrer">
              <span className={styles.repo}>{r.name}</span>
              <span className={styles.ago}>{timeAgo(r.pushedAt)}</span>
            </a>
          </li>
        ))}
      </ul>
      {gh.kit.ciPassing !== null && (
        <a href={gh.kit.url} target="_blank" rel="noopener noreferrer" className={gh.kit.ciPassing ? styles.ci : `${styles.ci} ${styles.ciFail}`}>
          <span className={styles.pulse} aria-hidden="true" />
          governance-kit CI {gh.kit.ciPassing ? "passing" : "failing"}
        </a>
      )}
    </DashboardCard>
  );
}
