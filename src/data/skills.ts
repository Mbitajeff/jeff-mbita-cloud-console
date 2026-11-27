export type Skill = {
  title: string;
  text: string;
};

/** Core skills, shared by the Classic CV, the Console and the Terminal. */
export const skills: Skill[] = [
  {
    title: "AWS",
    text: "EC2, VPC, S3, RDS, IAM, Lambda, API Gateway, DynamoDB, CloudFront, ECS, EKS and CloudWatch, designed against the Well-Architected Framework.",
  },
  {
    title: "Terraform and IaC",
    text: "Remote state, reusable versioned modules, workspaces and zero-downtime deployments. CloudFormation, Ansible, Python with Boto3 and Bash.",
  },
  {
    title: "CI/CD and DevSecOps",
    text: "GitHub Actions, CodePipeline and CodeBuild, with SAST, SCA, secret scanning, signed images and SBOMs built into the pipeline.",
  },
  {
    title: "Containers",
    text: "Docker, Kubernetes, Amazon ECS and Amazon EKS, with Helm and GitOps. Kubernetes and Cloud Native Associate certified.",
  },
  {
    title: "Cloud Security",
    text: "IAM least privilege, KMS, GuardDuty, CloudTrail and Config rules. Access control and privacy design, backed by the Google Cybersecurity certificate.",
  },
  {
    title: "Agentic AI on AWS",
    text: "Amazon Bedrock, Bedrock AgentCore, Strands Agents and MCP, plus identity, tool access, evaluation, observability and AI governance.",
  },
  {
    title: "Data Analysis",
    text: "SQL, Pandas and NumPy for cleaning and validating data, then dashboards, reports and business cases that leadership can act on.",
  },
  {
    title: "Development",
    text: "Python, TypeScript and JavaScript. React, Next.js, Node.js and Express, with REST APIs, microservices and event-driven design.",
  },
  {
    title: "Communication",
    text: "Client onboarding, runbooks and technical writing, mentoring, and explaining AWS to non-technical teams. 20 articles on Medium.",
  },
];
