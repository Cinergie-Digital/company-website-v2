import { forward } from "@/lib/proxy";
export const dynamic = "force-dynamic";

export async function POST(req) {
  const text = await req.text();
  if (text.length > 20_000) return Response.json({ error: "Message too large." }, { status: 413 });
  return forward(req, "/enquiries", { body: text, json: true });
}
