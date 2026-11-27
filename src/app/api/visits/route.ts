import { countVisit, readVisits } from "@/lib/visits";

export const dynamic = "force-dynamic";

/** GET: the current total. */
export async function GET() {
  return Response.json({ count: await readVisits() }, { headers: { "Cache-Control": "no-store" } });
}

/**
 * POST: count one visit. The browser calls this once per session.
 * Only requests from this site's own pages are counted.
 */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  return Response.json({ count: await countVisit() }, { headers: { "Cache-Control": "no-store" } });
}
