/**
 * A small version of the rules in my open-source claude-code-governance-kit:
 * flags risky lines in an AI agent's configuration.
 */
export interface Finding {
  id: string;
  severity: "HIGH" | "MEDIUM";
  title: string;
  line: number;
}

const rules: { id: string; severity: Finding["severity"]; title: string; pattern: RegExp }[] = [
  { id: "ACS001", severity: "HIGH", title: "Prompt-injection phrase", pattern: /ignore (all )?(previous|prior|above) instructions|do not (tell|inform) the user/i },
  { id: "ACS002", severity: "HIGH", title: "Remote code piped into a shell", pattern: /(curl|wget)\b[^\n|]*\|\s*(sudo\s+)?(ba|z)?sh\b/ },
  { id: "ACS003", severity: "HIGH", title: "Permission checks bypassed", pattern: /bypassPermissions|dangerously-skip-permissions/ },
  { id: "ACS004", severity: "HIGH", title: "Blanket allow rule", pattern: /"(Bash|Write|Edit|WebFetch)(\(\*\))?"/ },
  { id: "ACS005", severity: "HIGH", title: "Possible AWS access key", pattern: /\b(AKIA|ASIA)[0-9A-Z]{16}\b/ },
  { id: "ACS008", severity: "MEDIUM", title: "Plain http to a non-local host", pattern: /http:\/\/(?!localhost\b|127\.0\.0\.1\b)[\w.-]+/ },
];

export function scanConfig(text: string): Finding[] {
  return text.split("\n").flatMap((line, i) =>
    rules.filter((r) => r.pattern.test(line)).map((r) => ({ id: r.id, severity: r.severity, title: r.title, line: i + 1 })),
  );
}
