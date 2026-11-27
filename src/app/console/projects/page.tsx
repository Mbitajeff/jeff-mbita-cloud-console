import type { Metadata } from "next";
import Link from "next/link";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { projects } from "@/data/projects";
import { consoleViews } from "@/lib/consoleNav";
import styles from "../views.module.css";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <ConsolePageHeader title="Projects" subtitle="Things I designed, built and shipped" />
      <ul className={styles.grid3}>
        {projects.map((project) => (
          <li key={project.name} className={`glass ${styles.item}`}>
            <h2 className={styles.h2}>{project.name}</h2>
            <ul className={styles.bullets}>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className={styles.actions}>
              {project.architecture && (
                <Link href={`${consoleViews.architecture.href}?project=${project.architecture}`} className="btn btn-primary">
                  Architecture
                </Link>
              )}
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  GitHub ↗
                </a>
              )}
              {project.article && (
                <a href={project.article} target="_blank" rel="noopener noreferrer" className="btn btn-blue">
                  Article ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
