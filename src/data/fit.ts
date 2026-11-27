import { allCertifications, type Certification } from "./certifications";

/** "Find your fit" on the Dashboard: a team's focus, my best matching project and two credentials. */
export interface FitOption {
  id: string;
  label: string;
  project: string;
  url: string;
  text: string;
  badges: Certification[];
}

const GITHUB = "https://github.com/Mbitajeff/";

/** Looks a credential up by name, so a renamed one fails the build instead of showing a broken badge. */
function cert(name: string): Certification {
  const found = allCertifications.find((c) => c.name === name);
  if (!found) throw new Error(`Find your fit: no certification named "${name}"`);
  return found;
}

export const fitOptions: FitOption[] = [
  {
    id: "serverless",
    label: "Serverless and APIs",
    project: "AfroCinemax serverless app",
    url: GITHUB + "serverless-movies-app-afrocinemax",
    text: "Event-driven movie discovery on S3, CloudFront, API Gateway, Lambda and DynamoDB, all in Terraform.",
    badges: [cert("AWS Certified Solutions Architect - Professional"), cert("AWS Educate Getting Started with Serverless")],
  },
  {
    id: "security",
    label: "Security",
    project: "claude-code-governance-kit",
    url: GITHUB + "claude-code-governance-kit",
    text: "Open-source guardrails that scan AI coding agent configs for prompt injection, with CI and release checksums.",
    badges: [cert("Google Cybersecurity Professional Certificate (v2)"), cert("AWS Well-Architected Proficient")],
  },
  {
    id: "data",
    label: "Data and AI",
    project: "aws-agentic-ai-production",
    url: GITHUB + "aws-agentic-ai-production",
    text: "Taking a Bedrock AgentCore agent from prototype to production, plus data analysis day to day at CCI Global.",
    badges: [cert("Agentic AI: POC to Production on AWS"), cert("AWS Educate Machine Learning Foundations")],
  },
  {
    id: "platform",
    label: "Platform and DevOps",
    project: "application-delivery-pipeline",
    url: GITHUB + "application-delivery-pipeline",
    text: "A DevSecOps CI/CD pipeline for a FastAPI app with eight security gates: secrets, SAST, SCA and IaC scanning.",
    badges: [cert("Kubernetes and Cloud Native Associate (KCNA)"), cert("LFS250: Kubernetes and Cloud Native Essentials")],
  },
];
