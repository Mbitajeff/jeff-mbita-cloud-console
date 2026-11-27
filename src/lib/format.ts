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

/** "18 Nov 2026" from "2026-11-18". */
export function formatDay(ymd: string): string {
  const [, , d] = ymd.split("-");
  return `${Number(d)} ${formatMonth(ymd.slice(0, 7), true)}`;
}

/** "today", "3 days ago", "2 months ago" from an ISO timestamp. */
export function timeAgo(iso: string, now = Date.now()): string {
  const days = (now - new Date(iso).getTime()) / 86_400_000;
  if (days < 1) return "today";
  if (days < 2) return "yesterday";
  if (days < 30) return `${Math.floor(days)} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return months === 1 ? "1 month ago" : `${months} months ago`;
  const years = Math.floor(months / 12);
  return years === 1 ? "1 year ago" : `${years} years ago`;
}
