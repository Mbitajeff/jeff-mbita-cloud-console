import type { Metadata } from "next";
import { ArchitectureBuilder } from "@/components/console/ArchitectureBuilder";
import { ArchitectureViewer } from "@/components/console/ArchitectureViewer";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { architectures } from "@/data/architectures";

export const metadata: Metadata = { title: "Architecture" };

/** ?project=afro opens that project's diagram first (the Projects page links here this way). */
export default async function ArchitecturePage({ searchParams }: { searchParams: Promise<{ project?: string }> }) {
  const { project } = await searchParams;
  const initial = architectures.find((a) => a.id === project)?.id ?? architectures[0].id;

  return (
    <>
      <ConsolePageHeader
        title="Architecture"
        subtitle="How my projects are built. Send a request to walk through each one, or build your own below."
      />
      <ArchitectureViewer key={initial} initial={initial} />
      <ArchitectureBuilder />
    </>
  );
}
