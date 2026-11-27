/**
 * Every credential, grouped as on the site.
 * Dates are YYYY-MM. `url` is where anyone can verify it.
 * `cloud: true` counts toward the "Cloud certifications" stat.
 */
export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url: string;
  /** Short code shown when no badge image is available */
  mark: string;
  /** Badge or certificate image in public/badges/ */
  image?: string;
  /** Expiry for certifications that lapse, YYYY-MM */
  validUntil?: string;
  cloud?: boolean;
}

export interface CertificationGroup {
  label: string;
  /** Collapsed by default on the Certificates page */
  collapsed?: boolean;
  items: Certification[];
}

const CREDLY = "https://www.credly.com/badges/";
const BESA = "https://besa.techexpert.io/badge/jeffmbita6944384/";
const LI_LEARNING = "https://www.linkedin.com/learning/certificates/";
const LI_CERTS = "https://www.linkedin.com/in/jeff-mbita-a91672241/details/certifications/";

export const certificationGroups: CertificationGroup[] = [
  {
    label: "AWS Certifications",
    items: [
      { name: "AWS Certified Solutions Architect - Professional", image: "/badges/aws-solutions-architect-professional.png", issuer: "AWS", date: "2026-02", url: CREDLY + "9950608e-2a47-4fd5-a48e-c9188ab43a3b", mark: "SAP", validUntil: "2029-02", cloud: true },
      { name: "AWS Certified Cloud Practitioner", image: "/badges/aws-cloud-practitioner.png", issuer: "AWS", date: "2024-04", url: CREDLY + "46eedd72-460e-492b-9b89-747703c82749", mark: "CLF", validUntil: "2027-04", cloud: true },
    ],
  },
  {
    label: "Agentic AI on AWS",
    items: [
      { name: "Agentic AI: POC to Production on AWS", image: "/badges/besa-agentic-ai-poc-to-production.png", issuer: "BeSA Cloud Academy", date: "2026-09", url: "https://besa.techexpert.io/certification/jeffmbita6944384/agentic-ai-poc-to-production-on-aws-a9cca1", mark: "BeSA", cloud: true },
      { name: "AI Governance on AWS", image: "/badges/dataexpert-ai-governance.png", issuer: "DataExpert.io", date: "2026-09", url: BESA + "790", mark: "GOV", cloud: true },
      { name: "Agentic AI Evaluation and Observability", image: "/badges/dataexpert-evaluation-observability.png", issuer: "DataExpert.io", date: "2026-09", url: BESA + "789", mark: "EVAL", cloud: true },
      { name: "Design Authentication, Authorization and Logging", image: "/badges/dataexpert-auth-logging.png", issuer: "DataExpert.io", date: "2026-09", url: BESA + "788", mark: "AUTH", cloud: true },
      { name: "Building Agentic AI on Amazon EKS", image: "/badges/dataexpert-agentic-ai-eks.png", issuer: "DataExpert.io", date: "2026-09", url: BESA + "783", mark: "EKS", cloud: true },
      { name: "Building Agentic AI with AWS Serverless", image: "/badges/dataexpert-agentic-ai-serverless.png", issuer: "DataExpert.io", date: "2026-08", url: BESA + "782", mark: "SLS", cloud: true },
      { name: "Anatomy of an AI Agent", image: "/badges/dataexpert-anatomy-of-an-agent.png", issuer: "DataExpert.io", date: "2026-08", url: BESA + "780", mark: "AGT", cloud: true },
    ],
  },
  {
    label: "AWS Training and Badges",
    items: [
      { name: "AWS Well-Architected Proficient", image: "/badges/aws-well-architected-proficient.png", issuer: "AWS", date: "2025-03", url: CREDLY + "ff2bb88c-cac1-4d97-a6ec-01eeb17691b2", mark: "WA", cloud: true },
      { name: "AWS Educate Machine Learning Foundations", image: "/badges/aws-educate-ml-foundations.png", issuer: "AWS", date: "2025-06", url: CREDLY + "0f501437-4612-420c-b2a7-4b6a80854e80", mark: "ML", cloud: true },
      { name: "AWS Educate Getting Started with Serverless", image: "/badges/aws-educate-serverless.png", issuer: "AWS", date: "2025-03", url: CREDLY + "1270ee6b-4fc2-420d-ae88-f695c4c9270f", mark: "SLS", cloud: true },
      { name: "AWS Educate Introduction to Generative AI", image: "/badges/aws-educate-generative-ai.png", issuer: "AWS", date: "2025-03", url: CREDLY + "b4902a9d-d637-4492-b9c2-d755ef2fae45", mark: "GenAI", cloud: true },
      { name: "AWS Educate Introduction to Cloud 101", image: "/badges/aws-educate-cloud-101.png", issuer: "AWS", date: "2025-03", url: CREDLY + "402009d5-bb47-4779-8827-84e5ea61415b", mark: "101", cloud: true },
      { name: "AWS Academy Microservices and CI/CD Pipeline Builder", image: "/badges/aws-academy-microservices-cicd.png", issuer: "AWS", date: "2024-07", url: CREDLY + "e9ade0d3-ecec-4368-b91f-eec2d60b947e", mark: "CI/CD", cloud: true },
      { name: "AWS re/Start Graduate", image: "/badges/aws-restart-graduate.png", issuer: "AWS", date: "2024-05", url: CREDLY + "4629b093-f226-43c2-9fe5-735110fd2e0c", mark: "re/S", cloud: true },
    ],
  },
  {
    label: "Cloud Native",
    items: [
      { name: "Kubernetes and Cloud Native Associate (KCNA)", image: "/badges/linux-foundation-kcna.png", issuer: "The Linux Foundation", date: "2025-05", url: CREDLY + "0e2c41ad-510b-46cb-a3e3-788a1d75ee62", mark: "KCNA", validUntil: "2027-05", cloud: true },
      { name: "LFS250: Kubernetes and Cloud Native Essentials", image: "/badges/linux-foundation-lfs250.png", issuer: "The Linux Foundation", date: "2025-04", url: CREDLY + "0b7a6b16-7f35-4788-b3fb-939c54bfebf8", mark: "K8s", cloud: true },
      { name: "Cloud Computing Fundamentals", image: "/badges/ibm-cloud-computing-fundamentals.png", issuer: "IBM", date: "2025-04", url: CREDLY + "5e20b6a1-926f-4628-b79b-774ba0ab53e5", mark: "IBM", cloud: true },
    ],
  },
  {
    label: "Security",
    items: [
      { name: "Google Cybersecurity Professional Certificate (v2)", image: "/badges/google-cybersecurity-professional.png", issuer: "Google", date: "2026-07", url: CREDLY + "b54df17b-768c-48c4-bf3a-6159b5cae3d2", mark: "SEC" },
      { name: "Cybersecurity Fundamentals", image: "/badges/ibm-cybersecurity-fundamentals.png", issuer: "IBM", date: "2024-11", url: CREDLY + "707e922c-4c02-442a-8c57-e765c42251cb", mark: "IBM" },
      { name: "Career Essentials in Cybersecurity", image: "/badges/linkedin-career-essentials-cybersecurity.jpg", issuer: "Microsoft and LinkedIn", date: "2025-04", url: LI_LEARNING + "d8b7a23354db6556fdba9bf54e0529a2fe964e5a2e4b26f1f6fa7df62ba1ec5a", mark: "MS" },
      { name: "Microsoft Security Copilot (2024)", image: "/badges/linkedin-security-copilot.jpg", issuer: "LinkedIn Learning", date: "2025-04", url: LI_LEARNING + "e05c48c6809ed3817d59dde93127bf9f3f91e3f1a3a1678e43ab18a1bf7e796b", mark: "CPL" },
      { name: "Cybersecurity Foundations", image: "/badges/linkedin-cybersecurity-foundations.jpg", issuer: "LinkedIn Learning", date: "2025-04", url: LI_LEARNING + "4bece7522968c0006cb044bc949e73bfab82d4b9a2fd12c6bd9abb69f4a0025f", mark: "SEC" },
      { name: "Cybersecurity Awareness: Terminology", image: "/badges/linkedin-cybersecurity-terminology.jpg", issuer: "LinkedIn Learning", date: "2025-04", url: LI_LEARNING + "ca957a2ccfc5f9ab61b73263e30358de86d2524482288aba043840a0c404569b", mark: "SEC" },
      { name: "The Cybersecurity Threat Landscape", image: "/badges/linkedin-threat-landscape.jpg", issuer: "LinkedIn Learning", date: "2025-04", url: LI_LEARNING + "ed8889e6a002dc3468f9104c3e7e31264fcaf0f24e83de6c82f04d7433885373", mark: "SEC" },
    ],
  },
  {
    label: "AI",
    collapsed: true,
    items: [
      { name: "AI Skills Fest 2026", image: "/badges/microsoft-ai-skills-fest-2026.png", issuer: "Microsoft", date: "2026-06", url: CREDLY + "bdd59caa-3230-4d6d-a1d6-0c949dba8c67", mark: "AI" },
      { name: "Introducing Generative AI with AWS", image: "/badges/udacity-generative-ai-aws.jpg", issuer: "Udacity", date: "2025-05", url: "https://www.udacity.com/certificate/e/b5371acc-3d20-11f0-974e-1f910bd4cdc8", mark: "GenAI", cloud: true },
      { name: "AI Career Essentials", issuer: "ALX Africa", date: "2024-05", url: LI_CERTS, mark: "ALX" },
    ],
  },
  {
    label: "Networking",
    collapsed: true,
    items: [
      { name: "Networking Academy Learn-A-Thon 2025", image: "/badges/cisco-learn-a-thon-2025.png", issuer: "Cisco", date: "2025-02", url: CREDLY + "efca38d8-66b8-42f9-80db-fffd4a766dbf", mark: "NET" },
      { name: "Network Support and Security", image: "/badges/cisco-network-support-security.png", issuer: "Cisco Networking Academy", date: "2024-12", url: CREDLY + "7be39d9f-3a9e-405b-9c12-067c5620b0d3", mark: "NET" },
    ],
  },
  {
    label: "Other",
    collapsed: true,
    items: [
      { name: "McKinsey.org Forward Program", image: "/badges/mckinsey-forward-program.png", issuer: "McKinsey & Company", date: "2025-07", url: CREDLY + "4f2536f3-72a9-44b5-8d94-be4522b2ad9b", mark: "FWD" },
      { name: "Web Development Fundamentals", image: "/badges/ibm-web-development-fundamentals.png", issuer: "IBM", date: "2025-01", url: CREDLY + "62f40ae3-bbbf-490c-aeab-c78a8c0299b6", mark: "WEB" },
      { name: "Git and GitHub Essentials", issuer: "Amigoscode", date: "2024-12", url: "https://app.amigoscode.com/courses/1317178/certificate", mark: "GIT" },
      { name: "Electrical Grid Monitoring and SCADA Systems", image: "/badges/eit-scada-systems.jpg", issuer: "Engineering Institute of Technology", date: "2024-05", url: LI_CERTS, mark: "EIT" },
    ],
  },
];

export const allCertifications: Certification[] = certificationGroups.flatMap((g) => g.items);

export const cloudCertificationCount = allCertifications.filter((c) => c.cloud).length;

/** "Verify on Credly", "Verify on BeSA" and so on, from the credential's own URL. */
export function verifyLabel(url: string): string {
  if (url.includes("credly.com")) return "Verify on Credly";
  if (url.includes("besa.techexpert.io")) return "Verify on BeSA";
  if (url.includes("udacity.com")) return "Verify on Udacity";
  if (url.includes("linkedin.com/learning")) return "Verify on LinkedIn Learning";
  if (url.includes("amigoscode.com")) return "Verify on Amigoscode";
  return "View on LinkedIn";
}

/** False when the only proof is my LinkedIn certifications list, not an issuer page. */
export function hasIssuerVerification(url: string): boolean {
  return !url.startsWith(LI_CERTS);
}
