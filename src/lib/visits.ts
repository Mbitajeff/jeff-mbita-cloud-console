/**
 * The site's visit counter, kept in Upstash Redis (Vercel's Redis integration).
 * It stores one number and nothing about who visited: no IPs, no cookies.
 * Without the environment variables it switches itself off and the UI hides the count.
 */
const KEY = "jm:visits";

function config() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

async function redis(command: "incr" | "get"): Promise<number | null> {
  const c = config();
  if (!c) return null;
  try {
    const res = await fetch(`${c.url}/${command}/${encodeURIComponent(KEY)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${c.token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const { result } = (await res.json()) as { result: string | number | null };
    const n = Number(result ?? 0);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export const countVisit = () => redis("incr");
export const readVisits = () => redis("get");
