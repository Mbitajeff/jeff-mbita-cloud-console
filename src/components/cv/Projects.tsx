import { projects } from "@/data/projects";
import { CvSection } from "./CvSection";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <CvSection id="projects" title="Projects">
      <ul className={styles.grid}>
        {projects.map((project) => (
          <li key={project.name} className={styles.card}>
            <h3 className={styles.name}>{project.name}</h3>
            <ul className={styles.points}>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {(project.repo || project.article) && (
              <div className={styles.links}>
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    View on GitHub ↗
                  </a>
                )}
                {project.article && (
                  <a href={project.article} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    Read the article ↗
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </CvSection>
  );
}
