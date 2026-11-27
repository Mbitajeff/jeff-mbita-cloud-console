import type { IconName } from "@/lib/icons";

/**
 * Data for "Build your own architecture" in the Console.
 * Which pairs of services can talk directly, why some can't,
 * and four starter designs.
 */
export const builderServices = [
  "CloudFront",
  "API Gateway",
  "Lambda",
  "DynamoDB",
  "S3",
  "ECS",
  "RDS",
  "VPC",
  "SNS",
  "IAM",
  "CloudWatch",
  "Bedrock",
] as const;

export type BuilderService = (typeof builderServices)[number];

export const builderIcons: Record<BuilderService, IconName> = {
  CloudFront: "cdn",
  "API Gateway": "api",
  Lambda: "fn",
  DynamoDB: "db",
  S3: "bucket",
  ECS: "build",
  RDS: "db",
  VPC: "shield",
  SNS: "bell",
  IAM: "key",
  CloudWatch: "chart",
  Bedrock: "agent",
};

/** Services each one can connect to directly in a realistic AWS design. Checked both ways. */
export const allowedLinks: Record<BuilderService, BuilderService[]> = {
  CloudFront: ["S3", "API Gateway", "Lambda", "ECS", "CloudWatch", "IAM"],
  "API Gateway": ["CloudFront", "Lambda", "ECS", "DynamoDB", "SNS", "IAM", "CloudWatch"],
  Lambda: ["CloudFront", "API Gateway", "DynamoDB", "S3", "RDS", "SNS", "Bedrock", "CloudWatch", "IAM", "VPC"],
  ECS: ["CloudFront", "API Gateway", "RDS", "DynamoDB", "S3", "SNS", "Bedrock", "CloudWatch", "IAM", "VPC"],
  DynamoDB: ["API Gateway", "Lambda", "ECS", "CloudWatch", "IAM"],
  S3: ["CloudFront", "Lambda", "ECS", "SNS", "IAM", "CloudWatch"],
  RDS: ["Lambda", "ECS", "VPC", "CloudWatch", "IAM"],
  VPC: ["Lambda", "ECS", "RDS"],
  SNS: ["API Gateway", "Lambda", "ECS", "S3", "CloudWatch"],
  IAM: ["CloudFront", "API Gateway", "Lambda", "ECS", "DynamoDB", "S3", "RDS", "Bedrock"],
  CloudWatch: ["CloudFront", "API Gateway", "Lambda", "ECS", "DynamoDB", "RDS", "S3", "SNS", "Bedrock"],
  Bedrock: ["Lambda", "ECS", "IAM", "CloudWatch"],
};

/** Why a tempting but wrong link fails, keyed "A|B" (either order is looked up). */
export const rejectReasons: Record<string, string> = {
  "CloudFront|DynamoDB": "CloudFront serves content and can't query a database. Put API Gateway and Lambda in between.",
  "CloudFront|RDS": "CloudFront can't reach a database. Route through compute such as Lambda or ECS.",
  "CloudFront|Bedrock": "Never expose a model to the edge directly. Call Bedrock from Lambda or ECS with IAM.",
  "API Gateway|RDS": "RDS lives in private subnets. API Gateway should invoke Lambda or ECS, which then query RDS.",
  "API Gateway|S3": "Possible, but serving files through API Gateway is costly. CloudFront in front of S3 is the standard pattern.",
  "DynamoDB|RDS": "Databases don't talk to each other directly. Sync them through Lambda or DMS.",
  "S3|DynamoDB": "S3 can't write to DynamoDB on its own. Trigger a Lambda on the S3 event instead.",
  "VPC|DynamoDB": "DynamoDB isn't inside a VPC. Use a VPC gateway endpoint from Lambda or ECS.",
  "Bedrock|DynamoDB": "Bedrock doesn't write to DynamoDB. Let Lambda store the model's results.",
};

/** What a good link does, keyed "A|B" (either order is looked up). */
export const linkExplanations: Record<string, string> = {
  "CloudFront|S3": "CloudFront caches your S3 site at the edge, with Origin Access Control.",
  "CloudFront|API Gateway": "CloudFront fronts the API for caching, WAF and one domain.",
  "API Gateway|Lambda": "Each API request invokes a function. Pay per call.",
  "Lambda|DynamoDB": "Single-digit millisecond reads and writes, no servers.",
  "Lambda|Bedrock": "Lambda calls the model with a scoped IAM role.",
  "IAM|Lambda": "Each function gets its own least-privilege execution role.",
  "CloudWatch|Lambda": "Logs, metrics and alarms for every invocation.",
  "ECS|RDS": "Containers query RDS inside private subnets.",
  "VPC|RDS": "RDS stays in private subnets with no public endpoint.",
};

export interface BuilderTemplate {
  label: string;
  /** Each service with its canvas position: x in percent of width, y in pixels */
  services: { name: BuilderService; x: number; y: number }[];
  links: [BuilderService, BuilderService][];
}

export const builderTemplates: BuilderTemplate[] = [
  {
    label: "Serverless API",
    services: [
      { name: "CloudFront", x: 12, y: 70 },
      { name: "S3", x: 12, y: 250 },
      { name: "API Gateway", x: 36, y: 70 },
      { name: "Lambda", x: 62, y: 160 },
      { name: "DynamoDB", x: 88, y: 160 },
      { name: "IAM", x: 62, y: 270 },
      { name: "CloudWatch", x: 62, y: 50 },
    ],
    links: [
      ["CloudFront", "S3"],
      ["CloudFront", "API Gateway"],
      ["API Gateway", "Lambda"],
      ["Lambda", "DynamoDB"],
      ["IAM", "Lambda"],
      ["CloudWatch", "Lambda"],
    ],
  },
  {
    label: "Static website",
    services: [
      { name: "CloudFront", x: 25, y: 110 },
      { name: "S3", x: 62, y: 110 },
      { name: "IAM", x: 62, y: 250 },
      { name: "CloudWatch", x: 25, y: 250 },
    ],
    links: [
      ["CloudFront", "S3"],
      ["IAM", "S3"],
      ["CloudWatch", "CloudFront"],
    ],
  },
  {
    label: "Containers",
    services: [
      { name: "CloudFront", x: 12, y: 160 },
      { name: "ECS", x: 44, y: 160 },
      { name: "RDS", x: 82, y: 160 },
      { name: "VPC", x: 62, y: 60 },
      { name: "IAM", x: 44, y: 270 },
      { name: "CloudWatch", x: 24, y: 60 },
    ],
    links: [
      ["CloudFront", "ECS"],
      ["ECS", "RDS"],
      ["VPC", "ECS"],
      ["VPC", "RDS"],
      ["IAM", "ECS"],
      ["CloudWatch", "ECS"],
    ],
  },
  {
    label: "AI agent",
    services: [
      { name: "API Gateway", x: 12, y: 160 },
      { name: "Lambda", x: 42, y: 160 },
      { name: "Bedrock", x: 78, y: 80 },
      { name: "DynamoDB", x: 78, y: 250 },
      { name: "IAM", x: 60, y: 280 },
      { name: "CloudWatch", x: 42, y: 50 },
    ],
    links: [
      ["API Gateway", "Lambda"],
      ["Lambda", "Bedrock"],
      ["Lambda", "DynamoDB"],
      ["IAM", "Lambda"],
      ["IAM", "Bedrock"],
      ["CloudWatch", "Lambda"],
    ],
  },
];
