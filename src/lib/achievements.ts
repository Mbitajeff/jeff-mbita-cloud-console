/**
 * Small hidden achievements across the site. Stored only in the visitor's own
 * browser (localStorage), never sent anywhere.
 */
export const achievementDefs = [
  { id: "explorer", title: "Explorer", text: "Opened every Console page", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z" },
  { id: "power_user", title: "Power User", text: "Opened the command palette", icon: "M4 7h16v10H4zM7 11h2M11 11h2M15 11h2M8 14h8" },
  { id: "collector", title: "Collector", text: "Opened 5 credentials", icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8" },
  { id: "architect", title: "Architect", text: "Scored 6/6 on the Well-Architected review", icon: "M4 20h16M6 20V9l6-5 6 5v11M10 20v-6h4v6" },
  { id: "storyteller", title: "Storyteller", text: "Read My Journey to the end", icon: "M4 5a2 2 0 0 1 2-2h6v18H6a2 2 0 0 1-2-2zM12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" },
  { id: "incident", title: "Incident Commander", text: "Contained the AI agent incident", icon: "M12 3l9 16H3zM12 10v4M12 17h.01" },
  { id: "deployer", title: "Ship It", text: "Ran the deploy pipeline", icon: "M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5z" },
  { id: "least_priv", title: "Least Privilege", text: "Found the hidden sudo command", icon: "M15 7a4 4 0 1 0-3.5 6L5 19.5V21h3v-2h2v-2h2l1-1A4 4 0 0 0 15 7z" },
] as const;

export type AchievementId = (typeof achievementDefs)[number]["id"];

const KEY = "jm-achievements";
const EVENT = "jm:achievement";
const EMPTY: AchievementId[] = [];
let cache: { raw: string | null; value: AchievementId[] } = { raw: null, value: EMPTY };

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // blocked storage (private mode): achievements just won't persist
  }
}

/** Unlocked ids. Returns the same array until it changes, as useSyncExternalStore needs. */
export function getUnlocked(): AchievementId[] {
  const raw = read(KEY);
  if (raw !== cache.raw) {
    let value: AchievementId[] = EMPTY;
    try {
      const parsed: unknown = JSON.parse(raw ?? "[]");
      if (Array.isArray(parsed)) value = parsed.filter((id): id is AchievementId => achievementDefs.some((d) => d.id === id));
    } catch {
      // corrupted value: start again
    }
    cache = { raw, value };
  }
  return cache.value;
}

export const getServerUnlocked = () => EMPTY;

export function subscribeAchievements(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Unlocks an achievement once and announces it to the toast. Browser only. */
export function unlock(id: AchievementId) {
  const current = getUnlocked();
  if (current.includes(id)) return;
  write(KEY, JSON.stringify([...current, id]));
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
}

/** Counts something in this browser and returns the new total, for "open 5 credentials" style goals. */
export function bump(counter: string): number {
  const key = `jm-count-${counter}`;
  const next = (Number(read(key)) || 0) + 1;
  write(key, String(next));
  return next;
}

/** Remembers which items in a set were seen, and returns how many. */
export function remember(set: string, item: string): number {
  const key = `jm-seen-${set}`;
  let seen: string[] = [];
  try {
    const parsed: unknown = JSON.parse(read(key) ?? "[]");
    if (Array.isArray(parsed)) seen = parsed.filter((x): x is string => typeof x === "string");
  } catch {
    // start again
  }
  if (!seen.includes(item)) {
    seen.push(item);
    write(key, JSON.stringify(seen));
  }
  return seen.length;
}

export const ACHIEVEMENT_EVENT = EVENT;
