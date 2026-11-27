"use client";

import { useVisits } from "@/lib/useVisits";

/** Counts the visit once per session, from whichever page the visitor lands on. Renders nothing. */
export function VisitBeacon() {
  useVisits();
  return null;
}
