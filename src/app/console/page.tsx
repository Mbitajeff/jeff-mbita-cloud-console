import type { Metadata } from "next";
import Link from "next/link";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { DeployCard } from "@/components/console/DeployCard";
import { FitCard } from "@/components/console/FitCard";
import { GitHubCard } from "@/components/console/GitHubCard";
import { StatCards } from "@/components/console/StatCards";
import { profile } from "@/data/profile";
import { consoleViews } from "@/lib/consoleNav";
import { site } from "@/lib/site";
import styles from "./page.module.css";

// The layout's title template only reaches child routes, so the dashboard spells out its own.
export const metadata: Metadata = { title: { absolute: "Dashboard | Jeff's Cloud Console" } };

// Rebuild at most once an hour so the GitHub card stays fresh without hitting rate limits.
export const revalidate = 3600;

export default function DashboardPage() {
  return (
    <>
      <ConsolePageHeader title="Dashboard" subtitle={profile.dashboardSubtitle}>
        <a href={site.links.resume} target="_blank" rel="noopener noreferrer" className="btn btn-blue">
          Download resume
        </a>
        <Link href={consoleViews.contact.href} className="btn btn-primary">
          Contact me
        </Link>
      </ConsolePageHeader>
      <StatCards />
      <section className={`glass card ${styles.about}`} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.h2}>
          About
        </h2>
        <p>{profile.about}</p>
      </section>
      <div className={styles.trio}>
        <DeployCard />
        <FitCard />
        <GitHubCard />
      </div>
    </>
  );
}
