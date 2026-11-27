import { articles } from "@/data/articles";
import { allCertifications } from "@/data/certifications";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { consoleViews } from "./consoleNav";
import { experiences } from "./experiences";
import { site } from "./site";

/** Something the command palette can do: go to a page, open a link or run an action. */
export type Command = {
  id: string;
  type: "PAGE" | "MODE" | "ACTION" | "CERT" | "PROJECT" | "SKILL" | "ARTICLE";
  label: string;
  hint: string;
} & ({ href: string } | { url: string } | { action: "toggle-theme" });

const pages: Command[] = Object.entries(consoleViews).map(([id, view]) => ({
  id: `page-${id}`,
  type: "PAGE",
  label: view.label,
  hint: "Console",
  href: view.href,
}));

const modes: Command[] = experiences
  .filter((e) => e.href !== "/console")
  .map((e) => ({ id: `mode-${e.href}`, type: "MODE", label: e.label, hint: "Another way to explore", href: e.href }));

const actions: Command[] = [
  { id: "theme", type: "ACTION", label: "Toggle dark or light mode", hint: "Appearance", action: "toggle-theme" },
  { id: "resume", type: "ACTION", label: "Download resume", hint: "PDF", url: site.links.resume },
  { id: "email", type: "ACTION", label: "Email me", hint: site.email, url: `mailto:${site.email}` },
];

const searchable: Command[] = [
  ...allCertifications.map<Command>((c) => ({ id: `cert-${c.name}`, type: "CERT", label: c.name, hint: c.issuer, href: consoleViews.certificates.href })),
  ...projects.map<Command>((p) => ({ id: `project-${p.name}`, type: "PROJECT", label: p.name, hint: p.points[0], href: consoleViews.projects.href })),
  ...skills.map<Command>((s) => ({ id: `skill-${s.title}`, type: "SKILL", label: s.title, hint: s.text, href: consoleViews.skills.href })),
  ...articles.map<Command>((a) => ({ id: `article-${a.url}`, type: "ARTICLE", label: a.title, hint: `Medium · ${a.topic}`, url: a.url })),
];

/** Shown before the visitor types anything. */
export const defaultCommands: Command[] = [...pages, ...modes, ...actions];

const allCommands: Command[] = [...defaultCommands, ...searchable];

/** Every word typed must appear in the label, hint or type. Labels that start with the query rank first. */
export function searchCommands(query: string, limit = 8): Command[] {
  const q = query.trim().toLowerCase();
  if (!q) return defaultCommands;
  const words = q.split(/\s+/);
  return allCommands
    .filter((c) => {
      const text = `${c.label} ${c.hint} ${c.type}`.toLowerCase();
      return words.every((w) => text.includes(w));
    })
    .sort((a, b) => Number(b.label.toLowerCase().startsWith(q)) - Number(a.label.toLowerCase().startsWith(q)))
    .slice(0, limit);
}
