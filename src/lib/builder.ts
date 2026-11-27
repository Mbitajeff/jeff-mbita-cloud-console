import { allowedLinks, linkExplanations, rejectReasons, type BuilderService } from "@/data/builder";

/** Rules for "Build your own architecture", kept apart from the UI so they are easy to read and test. */

export type Link = [BuilderService, BuilderService];

export interface Feedback {
  kind: "info" | "ok" | "bad";
  text: string;
}

const lookup = (table: Record<string, string>, a: BuilderService, b: BuilderService) => table[`${a}|${b}`] ?? table[`${b}|${a}`];

export function canConnect(a: BuilderService, b: BuilderService): boolean {
  return allowedLinks[a].includes(b) || allowedLinks[b].includes(a);
}

export function hasLink(links: Link[], a: BuilderService, b: BuilderService): boolean {
  return links.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

/** Tries to connect two services. Returns the new links (unchanged when rejected) and what to tell the visitor. */
export function connect(links: Link[], a: BuilderService, b: BuilderService): { links: Link[]; feedback: Feedback } {
  if (hasLink(links, a, b)) return { links, feedback: { kind: "info", text: `${a} and ${b} are already connected.` } };
  if (!canConnect(a, b)) {
    const why = lookup(rejectReasons, a, b) ?? `${a} doesn't connect to ${b} directly in real AWS designs. Add a service in between, such as Lambda.`;
    return { links, feedback: { kind: "bad", text: why } };
  }
  const good = lookup(linkExplanations, a, b) ?? "Valid connection.";
  return { links: [...links, [a, b]], feedback: { kind: "ok", text: `${a} → ${b}. ${good}` } };
}

export interface Check {
  pillar: string;
  ok: boolean;
  text: string;
}

/** Six checks inspired by the AWS Well-Architected pillars. */
export function reviewDesign(placed: BuilderService[], links: Link[]): Check[] {
  const has = (s: BuilderService) => placed.includes(s);
  const linked = (s: BuilderService) => links.some(([x, y]) => x === s || y === s);
  const rows: [string, boolean, string, string][] = [
    ["Entry point", has("CloudFront") || has("API Gateway"), "Users come in through CloudFront or API Gateway.", "Add CloudFront or API Gateway as the front door."],
    ["Compute", has("Lambda") || has("ECS"), "Lambda or ECS runs the logic.", "Add Lambda for events or ECS for containers."],
    ["Data", has("DynamoDB") || has("RDS") || has("S3"), "Data has a durable home.", "Add DynamoDB, RDS or S3."],
    ["Security", has("IAM") && linked("IAM"), "IAM is wired in for least-privilege access.", "Connect IAM to your compute so every part gets least privilege."],
    ["Operations", has("CloudWatch") && linked("CloudWatch"), "CloudWatch collects logs, metrics and alarms.", "Connect CloudWatch for logs, metrics and alarms."],
    ["Reliability", placed.length > 1 && placed.every(linked), "Every service is connected. Nothing is orphaned.", "Connect every service. Orphans fail silently."],
  ];
  return rows.map(([pillar, ok, yes, no]) => ({ pillar, ok, text: ok ? yes : no }));
}
