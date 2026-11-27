"use client";

import { useEffect } from "react";
import { bump, unlock } from "@/lib/achievements";

/** Collector: unlocked after opening five credentials (links marked data-credential). Renders nothing. */
export function CredentialTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.("[data-credential]")) return;
      if (bump("credentials") >= 5) unlock("collector");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
