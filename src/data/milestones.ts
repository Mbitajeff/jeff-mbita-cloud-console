/** Career milestones, newest first. `tone` picks the accent on the timeline. */
export type MilestoneIcon = "rocket" | "cert" | "award" | "job" | "pen" | "team" | "grad";

export interface Milestone {
  /** YYYY-MM */
  date: string;
  title: string;
  text: string;
  icon: MilestoneIcon;
  tone: "ok" | "accent" | "link";
}

export const milestones: Milestone[] = [
  {
    date: "2026-11",
    title: "Released claude-code-governance-kit",
    text: "Published open-source guardrails for teams adopting AI coding agents, with CI, release checksums and private vulnerability reporting.",
    icon: "rocket",
    tone: "ok",
  },
  {
    date: "2026-09",
    title: "Agentic AI: POC to Production",
    text: "Completed BeSA Cohort 10 and seven badges on agent design, security, evaluation and governance on AWS.",
    icon: "cert",
    tone: "accent",
  },
  {
    date: "2026-09",
    title: "Honorable Mention for Braid",
    text: "Our fair mentorship pairing engine was recognised at Mentor Me Collective x Grow with Google 2026.",
    icon: "award",
    tone: "accent",
  },
  {
    date: "2026-07",
    title: "Google Cybersecurity Professional",
    text: "Earned the Google Cybersecurity Professional Certificate.",
    icon: "cert",
    tone: "link",
  },
  {
    date: "2026-02",
    title: "AWS Solutions Architect - Professional",
    text: "Earned the professional-level AWS architecture certification. The announcement reached more than 31,000 people on LinkedIn.",
    icon: "cert",
    tone: "accent",
  },
  {
    date: "2025-12",
    title: "Data Analyst at CCI Global",
    text: "Joined CCI Global HQ working on commercial intelligence, data validation and bid analysis.",
    icon: "job",
    tone: "link",
  },
  {
    date: "2025-05",
    title: "Kubernetes and Cloud Native Associate",
    text: "Earned the KCNA certification from The Linux Foundation.",
    icon: "cert",
    tone: "link",
  },
  {
    date: "2024-11",
    title: "Started writing on Medium",
    text: "Began publishing articles on AWS. Now 20 articles on Terraform, containers and agentic AI.",
    icon: "pen",
    tone: "ok",
  },
  {
    date: "2024-06",
    title: "Project Lead, CloudmyTribe",
    text: "Ran cloud workshops and mentored aspiring engineers on AWS fundamentals and certification paths.",
    icon: "team",
    tone: "ok",
  },
  {
    date: "2024-04",
    title: "AWS Certified Cloud Practitioner",
    text: "First AWS certification, earned during AWS re/Start at Azubi Africa.",
    icon: "cert",
    tone: "accent",
  },
  {
    date: "2023-10",
    title: "BSc Control Engineering",
    text: "Graduated Second Class Upper from Multimedia University of Kenya.",
    icon: "grad",
    tone: "link",
  },
];
