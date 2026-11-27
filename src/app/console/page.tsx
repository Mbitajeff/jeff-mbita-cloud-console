import type { Metadata } from "next";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { StatCards } from "@/components/console/StatCards";
import { profile } from "@/data/profile";

// The layout's title template only reaches child routes, so the dashboard spells out its own.
export const metadata: Metadata = { title: { absolute: "Dashboard | Jeff's Cloud Console" } };

export default function DashboardPage() {
  return (
    <>
      <ConsolePageHeader title="Dashboard" subtitle={profile.dashboardSubtitle} />
      <StatCards />
    </>
  );
}
