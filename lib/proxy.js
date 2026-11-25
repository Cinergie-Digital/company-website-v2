import "server-only";
import { ADMIN_API_URL, INTERNAL_API_KEY } from "./config";

/* Forward a browser form post to the content API from the server, so the API origin and key stay private. */
const hits = new Map();
export function tooMany(ip, limit = 12, windowMs = 60_000) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return arr.length > limit;
}
/* behind a proxy the visitor's address arrives in these headers; without one every visitor would share a single rate-limit bucket */
export const clientIp = (req) => (req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0] || req.headers.get("x-real-ip") || "").trim() || "unknown";

export async function forward(req, path, { body, json }) {
  const ip = clientIp(req);
  if (tooMany(ip)) return Response.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  try {
    const res = await fetch(`${ADMIN_API_URL}/api/public${path}`, {
      method: "POST", body, cache: "no-store", signal: AbortSignal.timeout(25_000),
      headers: { "x-internal-key": INTERNAL_API_KEY, "x-client-ip": ip, ...(json ? { "content-type": "application/json" } : {}) },
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok) console.warn(`[forward ${path}] API answered ${res.status}: ${payload.error || "no message"}${payload.fields ? " " + JSON.stringify(payload.fields) : ""}`);
    return Response.json(payload, { status: res.status, headers: { "cache-control": "no-store" } });
  } catch (e) {
    console.error(`[forward ${path}]`, e.message);
    return Response.json({ error: "Service temporarily unavailable." }, { status: 502 });
  }
}
