/**
 * Work history and education, newest first.
 * Dates are YYYY-MM; a missing `end` means current.
 */
export interface Job {
  title: string;
  company: string;
  /** Team or kind of work, shown after the company */
  context?: string;
  start: string;
  end?: string;
  points: string[];
}

export interface Education {
  title: string;
  institution: string;
  start: string;
  end: string;
}

export const jobs: Job[] = [
  {
    title: "Data Analyst",
    company: "CCI Global HQ",
    context: "Commercial and market intelligence, RFP and bid analysis",
    start: "2025-12",
    points: [
      "Analyse large company and decision-maker datasets to prioritise commercial opportunities for leadership",
      "Build and validate structured datasets from multiple sources, improving data quality for reporting",
      "Review RFP and tender requirements, flag obligations and gaps, and draft clarification questions",
      "Produce business cases, opportunity analysis, reports and dashboards for leadership",
    ],
  },
  {
    title: "Technical Support",
    company: "Skyned Consults Ltd.",
    start: "2025-05",
    end: "2025-08",
    points: [
      "First point of contact for telecom and fibre customers",
      "Resolved connectivity and infrastructure tickets with clear communication",
      "Configured customer networks, VPNs and cloud access",
      "Supported system monitoring to minimise downtime",
    ],
  },
  {
    title: "Cloud Engineer (Part-time)",
    company: "Shinrai Technologies",
    context: "Enterprise clients",
    start: "2025-03",
    end: "2025-04",
    points: [
      "Media platform on S3, Rekognition, Translate and Transcribe: manual moderation down 90%, multilingual reach up 45%",
      "CI/CD with Terraform, CloudFormation and CodePipeline",
      "Well-Architected Reviews: compliance up 30%, monthly spend down up to 35%",
      "Cloud onboarding raised successful deployment rates by 35%",
    ],
  },
  {
    title: "DevOps / Cloud Engineer",
    company: "E&M Technology House Ltd",
    start: "2024-12",
    end: "2025-02",
    points: [
      "Provisioned AWS environments with Terraform: manual effort down 40%",
      "Cut total cost of ownership by 40% with rightsizing, storage tiering and Reserved Instances",
      "Zero-downtime cutovers for retail and healthcare clients with more than 10K daily users",
      "Architecture boards and technical debt register using TOGAF and SAFe",
    ],
  },
  {
    title: "Cloud Engineer (Freelance)",
    company: "Independent projects",
    context: "Auction, education technology and small-business clients",
    start: "2024-01",
    end: "2024-12",
    points: [
      "Migrated Andy's Car Auction to AWS: customer reach up 30%",
      "ML-powered OCR pipeline for AcadeML on SageMaker and Lambda: processing up 25%",
      "Real-time inventory system: stock tracking accuracy up 35%",
      "Containerised MERN microservices on ECS and EKS",
    ],
  },
  {
    title: "Engineer Intern",
    company: "Kenya Power",
    context: "E-plant Depot",
    start: "2023-04",
    end: "2023-09",
    points: [
      "Maintenance and troubleshooting of electrical equipment and systems",
      "Tested and repaired transformers",
      "Supported upgrades and new installations",
    ],
  },
];

export const education: Education[] = [
  { title: "Google Cybersecurity Professional", institution: "Mentor Me Collective x Grow with Google", start: "2026-03", end: "2026-09" },
  { title: "Software Engineering, MERN Stack", institution: "Power Learn Project Africa", start: "2025-02", end: "2025-08" },
  { title: "AWS re/Start, Cloud Computing", institution: "Azubi Africa", start: "2024-01", end: "2024-05" },
  { title: "BSc Control Engineering, Second Class Upper", institution: "Multimedia University of Kenya", start: "2019-09", end: "2023-10" },
];
