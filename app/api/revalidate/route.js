import { revalidatePath, revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";
import { REVALIDATE_SECRET } from "@/lib/config";

const TAGS = new Set(["jobs", "insights", "case-studies", "pocs", "nav"]);
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/* Called by the admin portal after content is published, edited or removed. */
export async function POST(req) {
  const given = req.headers.get("x-revalidate-secret") || "";
  if (!REVALIDATE_SECRET || !same(given, REVALIDATE_SECRET)) return Response.json({ ok: false }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const tags = (Array.isArray(body.tags) ? body.tags : []).filter((t) => TAGS.has(t));
  for (const t of tags.length ? tags : TAGS) revalidateTag(t, { expire: 0 });
  revalidatePath("/", "layout");
  return Response.json({ ok: true, tags, at: Date.now() });
}
