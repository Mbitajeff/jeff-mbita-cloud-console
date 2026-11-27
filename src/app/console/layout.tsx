import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ExperienceHeader } from "@/components/ExperienceHeader";
import { CommandPalette } from "@/components/console/CommandPalette";
import { ConsoleSidebar } from "@/components/console/ConsoleSidebar";
import { StatusTicker } from "@/components/console/StatusTicker";
import { SystemOnline } from "@/components/console/SystemOnline";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  title: { template: "%s | Jeff's Cloud Console", default: "Jeff's Cloud Console" },
  description: "My portfolio as an AWS-style console: projects, architecture, certificates and more.",
};

export default function ConsoleLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <ExperienceHeader name="Cloud Console">
        <CommandPalette />
        <SystemOnline />
      </ExperienceHeader>
      <StatusTicker />
      <div className={styles.body}>
        <ConsoleSidebar />
        <main id="main" className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
