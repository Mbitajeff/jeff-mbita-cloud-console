/** The five ways to explore the site, in menu order. */
export const experiences = [
  { href: "/", label: "Landing" },
  { href: "/cv", label: "Classic CV" },
  { href: "/journey", label: "My Journey" },
  { href: "/console", label: "AWS Console" },
  { href: "/terminal", label: "Terminal" },
] as const;

export type ExperienceHref = (typeof experiences)[number]["href"];

/** True when a path belongs to an experience (/console/projects counts as /console). */
export function isCurrentExperience(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}
