import { forward } from "@/lib/proxy";
export const dynamic = "force-dynamic";
const MAX = 6 * 1024 * 1024;

export async function POST(req) {
  if (Number(req.headers.get("content-length") || 0) > MAX) return Response.json({ error: "That upload is too large." }, { status: 413 });
  const form = await req.formData().catch(() => null);
  if (!form) return Response.json({ error: "Invalid form." }, { status: 400 });
  return forward(req, "/applications", { body: form });
}
