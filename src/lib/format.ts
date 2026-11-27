const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2025-12" → "December 2025"; short: "Dec 2025" */
export function formatMonth(ym: string, short = false): string {
  const [year, month] = ym.split("-").map(Number);
  const name = MONTHS[month - 1];
  return `${short ? name.slice(0, 3) : name} ${year}`;
}

/** "2025-12" to undefined → "December 2025 - Present" */
export function formatPeriod(start: string, end?: string, short = false): string {
  return `${formatMonth(start, short)} - ${end ? formatMonth(end, short) : "Present"}`;
}
