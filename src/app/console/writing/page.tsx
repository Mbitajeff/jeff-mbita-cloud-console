import type { Metadata } from "next";
import { ConsolePageHeader } from "@/components/console/ConsolePageHeader";
import { WritingList } from "@/components/console/WritingList";
import { articles } from "@/data/articles";

export const metadata: Metadata = { title: "Writing" };

export default function WritingPage() {
  return (
    <>
      <ConsolePageHeader title="Writing" subtitle={`${articles.length} articles on Medium about AWS, Terraform, containers and agentic AI`} />
      <WritingList />
    </>
  );
}
