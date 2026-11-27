/** My Medium articles, newest first. Dates are YYYY-MM-DD. */
export const articleTopics = ["Agentic AI", "Serverless", "Containers", "Terraform", "DevOps", "Migration"] as const;

export type ArticleTopic = (typeof articleTopics)[number];

export interface Article {
  title: string;
  topic: ArticleTopic;
  date: string;
  url: string;
}

const MEDIUM = "https://medium.com/@jeffmbita69/";

const raw: [string, ArticleTopic, string, string][] = [
  ["Testing AWS Code in CI Without an AWS Account", "DevOps", "2026-11-18", "testing-aws-code-in-ci-without-an-aws-account-38c9cee12756"],
  ["Building a Serverless Movie App on AWS: Lambda, DynamoDB, S3, CloudFront and Terraform", "Serverless", "2026-10-12", "building-a-serverless-movie-app-on-aws-lambda-dynamodb-s3-cloudfront-and-terraform-b10c44f9248e"],
  ["Securing Agentic AI on AWS: Designing Identity, Tool Access, and Trust Boundaries", "Agentic AI", "2026-09-15", "securing-agentic-ai-on-aws-designing-identity-tool-access-and-trust-boundaries-7440b0dd94ee"],
  ["Self-Managed, Integrated, or Fully Managed: Choosing Your AI Agent Stack on Amazon EKS", "Agentic AI", "2026-09-10", "self-managed-integrated-or-fully-managed-choosing-your-ai-agent-stack-on-amazon-eks-0efcd38cfa39"],
  ["Deploying a Containerized Retail Application with Amazon ECS Managed Instances", "Containers", "2026-07-30", "deploying-a-containerized-retail-application-with-amazon-ecs-managed-instances-78cb40b73e5f"],
  ["Mastering Zero-Downtime Deployments with Terraform", "Terraform", "2026-04-07", "mastering-zero-downtime-deployments-with-terraform-26e4b5f9f9a2"],
  ["How Conditionals Make Terraform Infrastructure Dynamic and Efficient", "Terraform", "2026-04-07", "how-conditionals-make-terraform-infrastructure-dynamic-and-efficient-28e4cb181e4f"],
  ["Mastering Loops and Conditionals in Terraform", "Terraform", "2026-04-02", "mastering-loops-and-conditionals-in-terraform-ab55405d1f61"],
  ["Advanced Terraform Module Usage: Versioning, Gotchas, and Reuse Across Environments", "Terraform", "2026-04-01", "advanced-terraform-module-usage-versioning-gotchas-and-reuse-across-environments-1a0d93f36897"],
  ["Building Reusable Infrastructure with Terraform Modules", "Terraform", "2026-04-01", "building-reusable-infrastructure-with-terraform-modules-93e45f867555"],
  ["State Isolation: Terraform Workspaces vs File Layouts", "Terraform", "2026-03-31", "state-isolation-terraform-workspaces-vs-file-layouts-c30b4d0dfc1f"],
  ["Managing Terraform State: Remote Backends, S3, and DynamoDB Locking", "Terraform", "2026-03-30", "managing-terraform-state-remote-backends-s3-and-dynamodb-locking-d788a70bebb1"],
  ["Managing High Traffic Applications with AWS Elastic Load Balancer and Terraform", "Terraform", "2026-03-30", "managing-high-traffic-applications-with-aws-elastic-load-balancer-and-terraform-plus-state-a11944036b09"],
  ["Deploying a Highly Available Web App on AWS Using Terraform", "Terraform", "2026-03-26", "deploying-a-highly-available-web-app-on-aws-using-terraform-d3bc5dbf0ebe"],
  ["Deploying Your First Server with Terraform: A Beginner's Guide", "Terraform", "2026-03-25", "deploying-your-first-server-with-terraform-a-beginners-guide-1b0dd590ce9b"],
  ["Step-by-Step Guide: Terraform and AWS Setup", "Terraform", "2026-03-23", "step-by-step-guide-terraform-aws-setup-09ddd196259e"],
  ["What Is Infrastructure as Code and Why It's Transforming DevOps", "Terraform", "2026-03-23", "what-is-infrastructure-as-code-and-why-its-transforming-devops-ff368d539c44"],
  ["A Beginner's Journey into DevOps: Learning by Doing", "DevOps", "2025-08-14", "a-beginners-journey-into-devops-learning-by-doing-08ca961262c4"],
  ["Building a Well-Architected Microservices Application and a CI/CD Pipeline with AWS Services", "Containers", "2024-11-24", "building-a-well-architected-microservices-application-and-a-ci-cd-pipeline-with-aws-services-5912fc4f8268"],
  ["Andy's Car Auction Migration into AWS Cloud", "Migration", "2024-11-24", "andys-car-auction-migration-into-aws-cloud-620c901e5954"],
];

export const articles: Article[] = raw.map(([title, topic, date, slug]) => ({ title, topic, date, url: MEDIUM + slug }));
