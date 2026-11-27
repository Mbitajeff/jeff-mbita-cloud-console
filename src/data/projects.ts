/**
 * Featured projects, most relevant first.
 * `architecture` links a project to its interactive diagram in the Console.
 */
export type ArchitectureId = "afro" | "kit" | "pipe" | "agent";

export interface Project {
  name: string;
  points: string[];
  repo?: string;
  article?: string;
  architecture?: ArchitectureId;
}

const GITHUB = "https://github.com/Mbitajeff/";
const MEDIUM = "https://medium.com/@jeffmbita69/";

export const projects: Project[] = [
  {
    name: "Claude Code Governance Kit",
    architecture: "kit",
    repo: GITHUB + "claude-code-governance-kit",
    points: [
      "Scans agent config for prompt injection and risky permissions",
      "Hooks block secret access and audit every action",
      "Terraform caps Amazon Bedrock spend",
      "Shipped as a GitHub Action with SARIF output",
    ],
  },
  {
    name: "DevSecOps Delivery Pipeline",
    architecture: "pipe",
    repo: GITHUB + "application-delivery-pipeline",
    points: [
      "FastAPI service with 8 security gates",
      "SAST, SCA, IaC and secret scanning",
      "Signed images with an SBOM",
      "93 tests at 97.5% coverage",
    ],
  },
  {
    name: "AfroCinemax Serverless Movies App",
    architecture: "afro",
    repo: GITHUB + "serverless-movies-app-afrocinemax",
    article: MEDIUM + "building-a-serverless-movie-app-on-aws-lambda-dynamodb-s3-cloudfront-and-terraform-b10c44f9248e",
    points: [
      "Frontend on S3 behind CloudFront",
      "API Gateway and Python Lambdas",
      "Movie data in DynamoDB",
      "CSV ingestion with SNS alerts, all in Terraform",
    ],
  },
  {
    name: "Agentic AI to Production",
    architecture: "agent",
    repo: GITHUB + "aws-agentic-ai-production",
    article: MEDIUM + "securing-agentic-ai-on-aws-designing-identity-tool-access-and-trust-boundaries-7440b0dd94ee",
    points: [
      "Bedrock AgentCore agent, prototype to production",
      "Identity and tool access over MCP",
      "Role-based access control",
      "Evaluation and OpenTelemetry observability",
    ],
  },
  {
    name: "AI Agent Stack on Amazon EKS",
    article: MEDIUM + "self-managed-integrated-or-fully-managed-choosing-your-ai-agent-stack-on-amazon-eks-0efcd38cfa39",
    points: [
      "One support agent built three ways",
      "Self-managed, integrated and fully managed",
      "Amazon Bedrock and Strands Agents",
      "Trade-offs of control against effort",
    ],
  },
  {
    name: "Braid Mentorship Engine",
    repo: GITHUB + "Braid",
    points: [
      "Fair mentor and mentee pairing",
      "TypeScript, Next.js and AWS",
      "I owned security, access control and privacy",
      "Honorable Mention, Grow with Google 2026",
    ],
  },
  {
    name: "Well-Architected Microservices",
    repo: GITHUB + "Building-Microservices-and-a-CI-CD-Pipeline-with-AWS",
    article: MEDIUM + "building-a-well-architected-microservices-application-and-a-ci-cd-pipeline-with-aws-services-5912fc4f8268",
    points: [
      "Microservices on Amazon ECS",
      "CI/CD with CodePipeline and CodeBuild",
      "Designed against the Well-Architected pillars",
      "Presented at AWS Cloud Club Strathmore",
    ],
  },
  {
    name: "Terraform on AWS: 30 Days",
    repo: GITHUB + "Terraform",
    article: MEDIUM + "mastering-zero-downtime-deployments-with-terraform-26e4b5f9f9a2",
    points: [
      "Remote state in S3 with DynamoDB locking",
      "Reusable, versioned modules",
      "Highly available web tier with ALB",
      "Zero-downtime deployments, 12 articles",
    ],
  },
  {
    name: "Andy's Car Auction Migration",
    article: MEDIUM + "andys-car-auction-migration-into-aws-cloud-620c901e5954",
    points: [
      "Client migration to AWS",
      "Auto scaling EC2, RDS, S3 and load balancing",
      "24/7 online auctions",
      "Customer reach up 30%",
    ],
  },
];
