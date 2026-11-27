/**
 * Site-wide facts used across every experience.
 * Change a link or title here and it updates everywhere.
 */
/**
 * The public address. Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every build;
 * NEXT_PUBLIC_SITE_URL overrides it once a custom domain is attached.
 */
const url =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const site = {
  url,
  name: "Jeff Mbita",
  title: "Cloud Solutions Architect",
  currentRole: "Data Analyst at CCI Global",
  location: "Nairobi, Kenya",
  email: "jeffmbita69@gmail.com",
  availability: "Open to remote, hybrid or on-site roles",
  tagline: "From control systems to cloud systems.",
  photo: "/profile/jeff-mbita.jpg",
  description:
    "Cloud Solutions Architect and Data Analyst in Nairobi. I design, automate and secure systems on AWS.",
  links: {
    linkedin: "https://www.linkedin.com/in/jeff-mbita-a91672241",
    github: "https://github.com/Mbitajeff",
    medium: "https://medium.com/@jeffmbita69",
    resume: "https://jeff-mbita-portfolio.vercel.app/jeff-mbita-resume.pdf",
  },
} as const;

export type Site = typeof site;
