import "server-only";
import { ADMIN_API_URL, REVALIDATE } from "./config";

/* The content API is unreachable or answered with an error. Not the same as "no data" or "not found". */
export class ApiUnavailable extends Error {}

/* GET /api/public<path>. Returns parsed JSON, or null when the API says 404.
   Responses are cached by Next (tags let the admin portal purge them on publish). */
export async function apiGet(path, tags = []) {
  let res;
  try {
    res = await fetch(`${ADMIN_API_URL}/api/public${path}`, { next: { revalidate: REVALIDATE, tags }, signal: AbortSignal.timeout(8000) });
  } catch (e) {
    throw new ApiUnavailable(`Content API unreachable (${path}): ${e.message}`);
  }
  if (res.status === 404) return null;
  if (!res.ok) throw new ApiUnavailable(`Content API returned ${res.status} for ${path}`);
  return res.json();
}
