// GET /api/site-snapshot: the website's content as JSON files, for the static-site build (GitHub Actions).
// The build runs far from the database, so it reads published content here instead.
// Protected by SITE_SNAPSHOT_TOKEN: send it as "Authorization: Bearer <token>".
import { timingSafeEqual } from "crypto";
import type { Endpoint } from "payload";
import { buildSnapshot } from "../sync/pull";

function tokenMatches(header: string | null): boolean {
  const expected = process.env.SITE_SNAPSHOT_TOKEN ?? "";
  // A missing or short token would make the endpoint easy to guess, so it stays closed.
  if (expected.length < 32 || !header?.startsWith("Bearer ")) return false;
  const given = Buffer.from(header.slice("Bearer ".length));
  const wanted = Buffer.from(expected);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export const siteSnapshotEndpoint: Endpoint = {
  path: "/site-snapshot",
  method: "get",
  handler: async (req) => {
    if (!tokenMatches(req.headers.get("authorization"))) {
      return Response.json({ error: "Not allowed" }, { status: 401 });
    }
    try {
      const files = await buildSnapshot(req.payload);
      return Response.json({ generatedAt: new Date().toISOString(), files }, { headers: { "Cache-Control": "no-store" } });
    } catch (err) {
      req.payload.logger.error(`[cms] Site snapshot failed: ${String(err)}`);
      return Response.json({ error: String(err) }, { status: 500 });
    }
  },
};
