import type { IconName } from "@/lib/icons";
import type { ArchitectureId } from "./projects";

/**
 * The four project diagrams in the Console.
 * Nodes are in request order: the walkthrough lights them up one by one.
 */
export interface ArchitectureNode {
  name: string;
  icon: IconName;
  /** Short role label, for example "COMPUTE" or "SAST" */
  kind: string;
  text: string;
}

export interface Architecture {
  id: ArchitectureId;
  label: string;
  repo: string;
  metric: string;
  nodes: ArchitectureNode[];
}

const GITHUB = "https://github.com/Mbitajeff/";

export const architectures: Architecture[] = [
  {
    id: "afro",
    label: "AfroCinemax (Serverless)",
    repo: GITHUB + "serverless-movies-app-afrocinemax",
    metric: "Fully serverless · 100% Terraform",
    nodes: [
      { name: "Viewer", icon: "user", kind: "CLIENT", text: "Browses the catalogue and searches for a title." },
      { name: "CloudFront", icon: "cdn", kind: "EDGE", text: "Serves the static frontend from S3 over HTTPS." },
      { name: "API Gateway", icon: "api", kind: "API", text: "Two endpoints: search and movie list." },
      { name: "Lambda", icon: "fn", kind: "COMPUTE", text: "Python functions, each with its own least-privilege IAM role." },
      { name: "DynamoDB", icon: "db", kind: "DATABASE", text: "The Movies table on on-demand billing." },
      { name: "S3 ingest", icon: "bucket", kind: "INGESTION", text: "Uploading a CSV to a dedicated bucket refreshes the catalogue." },
      { name: "SNS", icon: "bell", kind: "NOTIFY", text: "Emails me whether ingestion succeeded or failed." },
    ],
  },
  {
    id: "kit",
    label: "Governance Kit (AI agents)",
    repo: GITHUB + "claude-code-governance-kit",
    metric: "10 rules · 15 tests · v0.1.1",
    nodes: [
      { name: "Pull request", icon: "git", kind: "TRIGGER", text: "Any change to CLAUDE.md, settings, skills, hooks or MCP config." },
      { name: "Config scan", icon: "scan", kind: "GITHUB ACTION", text: "Rules for prompt injection, permission bypass, blanket allow rules, piped shell installs, secrets and plain http." },
      { name: "SARIF", icon: "doc", kind: "REPORT", text: "Findings appear in GitHub code scanning with file and line." },
      { name: "Secret guard", icon: "shield", kind: "PRETOOLUSE HOOK", text: "Blocks the agent from reading .env, ~/.ssh and ~/.aws, including through shell commands." },
      { name: "Audit log", icon: "log", kind: "POSTTOOLUSE HOOK", text: "One JSON line per edit or command, never file contents." },
      { name: "Agent role", icon: "key", kind: "IAM", text: "Approved Bedrock models only, no admin actions, one-hour sessions." },
      { name: "Budgets", icon: "budget", kind: "COST GUARDRAIL", text: "Monthly Bedrock budget plus a daily circuit breaker." },
    ],
  },
  {
    id: "pipe",
    label: "DevSecOps Pipeline",
    repo: GITHUB + "application-delivery-pipeline",
    metric: "8 security gates · 93 tests · 97.5% coverage",
    nodes: [
      { name: "git push", icon: "git", kind: "TRIGGER", text: "Every push to main starts the pipeline." },
      { name: "Gitleaks", icon: "key", kind: "PRE-FLIGHT", text: "Secret scanning and lint before anything else runs." },
      { name: "Semgrep", icon: "scan", kind: "SAST", text: "Static analysis for the OWASP Top 10, alongside Trivy and Checkov." },
      { name: "pytest", icon: "chart", kind: "QUALITY GATE", text: "93 tests at 97.5% coverage." },
      { name: "Sign + SBOM", icon: "shield", kind: "SUPPLY CHAIN", text: "Image CVE scan, Syft SBOM and Cosign keyless signing." },
      { name: "OWASP ZAP", icon: "cdn", kind: "DAST", text: "Baseline dynamic scan against the running service." },
      { name: "Deploy", icon: "build", kind: "GATE", text: "Manual approval before production." },
    ],
  },
  {
    id: "agent",
    label: "Agentic AI to Production",
    repo: GITHUB + "aws-agentic-ai-production",
    metric: "Bedrock AgentCore · RBAC · OpenTelemetry",
    nodes: [
      { name: "User", icon: "user", kind: "CLIENT", text: "Signs in and calls the agent." },
      { name: "Identity", icon: "key", kind: "OAUTH 2.0", text: "Scoped tokens for the user and the agent." },
      { name: "AgentCore", icon: "agent", kind: "RUNTIME", text: "The agent runs on Amazon Bedrock AgentCore." },
      { name: "MCP tools", icon: "tool", kind: "TOOL ACCESS", text: "Tools exposed over MCP behind explicit trust boundaries." },
      { name: "RBAC", icon: "shield", kind: "AUTHORISATION", text: "Roles decide which tools each caller may use." },
      { name: "Observability", icon: "chart", kind: "OPENTELEMETRY", text: "Evaluation and traces before go-live." },
    ],
  },
];
