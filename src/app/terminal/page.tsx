import type { Metadata } from "next";
import { ExperienceHeader } from "@/components/ExperienceHeader";
import { Terminal } from "@/components/terminal/Terminal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Terminal | Jeff Mbita",
  description: "Explore my career from a command line: try help, projects, certs or incident.",
};

export default function TerminalPage() {
  return (
    <>
      <ExperienceHeader name="Terminal" />
      <main id="main" className={styles.main}>
        <Terminal />
      </main>
    </>
  );
}
