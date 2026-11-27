import { site } from "./site";

/** Every view in the Console, in sidebar order, with its 24x24 outline icon. */
export const consoleViews = {
  dashboard: { label: "Dashboard", href: "/console", icon: "M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z" },
  projects: { label: "Projects", href: "/console/projects", icon: "M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5z" },
  architecture: { label: "Architecture", href: "/console/architecture", icon: "M6 17a4 4 0 0 1 .5-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 17z" },
  experience: { label: "Experience", href: "/console/experience", icon: "M4 7h16v12H4zM9 7V5h6v2M4 12h16" },
  certificates: { label: "Certificates", href: "/console/certificates", icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8" },
  skills: { label: "Skills", href: "/console/skills", icon: "M14 6l4 4-8 8H6v-4zM13 7l4 4" },
  milestones: { label: "Milestones", href: "/console/milestones", icon: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" },
  writing: { label: "Writing", href: "/console/writing", icon: "M4 20h4L19 9l-4-4L4 16z" },
  contact: { label: "Contact", href: "/console/contact", icon: "M4 6h16v12H4zM4 7l8 6 8-6" },
} as const;

export type ConsoleView = keyof typeof consoleViews;

/** Sidebar groups. */
export const consoleGroups: { label: string; views: ConsoleView[] }[] = [
  { label: "Overview", views: ["dashboard"] },
  { label: "Proof of work", views: ["projects", "architecture", "experience"] },
  { label: "Credentials", views: ["certificates", "skills", "milestones"] },
  { label: "Share", views: ["writing", "contact"] },
];

/** Links that leave the site, with a short text mark in place of an icon. */
export const consoleExternal = [
  { label: "LinkedIn", mark: "in", url: site.links.linkedin },
  { label: "GitHub", mark: "GH", url: site.links.github },
  { label: "Medium", mark: "M", url: site.links.medium },
  { label: "Resume", mark: "CV", url: site.links.resume },
];
