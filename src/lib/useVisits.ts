"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "jm-visit-counted";

/** The visit total. Counts this visitor once per browser session. null while loading or when the counter is off. */
export function useVisits(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let counted = false;
    try {
      counted = sessionStorage.getItem(SESSION_KEY) === "1";
      if (!counted) sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      counted = true; // storage blocked: read only, so refreshes can't inflate the count
    }
    const controller = new AbortController();
    fetch("/api/visits", { method: counted ? "GET" : "POST", signal: controller.signal })
      .then((r) => (r.ok ? r.json() : { count: null }))
      .then((data: { count: number | null }) => setCount(typeof data.count === "number" ? data.count : null))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return count;
}
