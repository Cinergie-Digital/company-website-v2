import "server-only";
import { apiGet } from "./api";
import { toPost, toCase, toPoc, toRole } from "./adapters";

const EMPTY_NAV = { cases: [], pocs: [] };

/* Entries for the Proof mega menu. A failing API must not take down every page, so degrade to an empty menu. */
export async function loadNav() {
  try {
    const d = await apiGet("/nav", ["nav", "case-studies", "pocs"]);
    return d ? { cases: d.caseStudies.map((c) => ({ s: c.slug, t: c.title })), pocs: d.pocs.map((p) => ({ s: p.slug, n: p.name })) } : EMPTY_NAV;
  } catch (e) {
    console.error("[nav]", e.message);
    return EMPTY_NAV;
  }
}

const list = async (path, tags) => (await apiGet(path, tags))?.items ?? [];
const cases = (qs) => list(`/case-studies?${qs}`, ["case-studies"]);
const pocs = (qs = "") => list(`/proofs-of-concept${qs}`, ["pocs"]);

/* Fetch exactly the content a route needs (the slug in the URL drives the detail calls).
   Returns { notFound: true } when a detail record does not exist; throws ApiUnavailable when the API is down. */
export async function loadContent(path) {
  const [a, b] = path.split("/").filter(Boolean);
  const data = { posts: [], cases: [], pocs: [], roles: [], stats: { roles: 0 } };
  const q = encodeURIComponent;

  if (!a) {
    const [cs, ps, posts, jobs] = await Promise.all([cases("limit=3"), pocs("?featured=1"), list("/insights?limit=3", ["insights"]), list("/jobs", ["jobs"])]);
    Object.assign(data, { cases: cs.map((c) => toCase(c)), pocs: ps.map(toPoc), posts: posts.map((p) => toPost(p)), stats: { roles: jobs.length } });
  } else if (a === "services") {
    data.cases = (await cases(b ? `service=${q(b)}&limit=3` : "limit=3")).map((c) => toCase(c));
  } else if (a === "industries" && b) {
    const [cs, ps] = await Promise.all([cases(`industry=${q(b)}&limit=12`), pocs(`?industry=${q(b)}`)]);
    Object.assign(data, { cases: cs.map((c) => toCase(c)), pocs: ps.map(toPoc) });
  } else if (a === "products" && b) {
    data.cases = (await cases(`platform=${q(b)}&limit=12`)).map((c) => toCase(c));
  } else if (a === "case-studies" && !b) {
    data.cases = (await cases("limit=200")).map((c) => toCase(c));
  } else if (a === "case-studies") {
    const d = await apiGet(`/case-studies/${q(b)}`, ["case-studies", "pocs"]);
    if (!d) return { notFound: true };
    data.cases = [toCase(d.item, { relSlugs: d.related.map((r) => r.slug), pocSlug: d.poc ? d.poc.slug : "" }), ...d.related.map((r) => toCase(r))];
    data.pocs = d.poc ? [toPoc(d.poc)] : [];
  } else if (a === "demos" && !b) {
    data.pocs = (await pocs()).map(toPoc);
  } else if (a === "demos") {
    const d = await apiGet(`/proofs-of-concept/${q(b)}`, ["pocs", "case-studies"]);
    if (!d) return { notFound: true };
    data.pocs = [toPoc(d.item)];
    data.cases = d.caseStudy ? [toCase(d.caseStudy)] : [];
  } else if (a === "blogs" && !b) {
    data.posts = (await list("/insights?limit=200", ["insights"])).map((p) => toPost(p));
  } else if (a === "blogs") {
    const d = await apiGet(`/insights/${q(b)}`, ["insights"]);
    if (!d) return { notFound: true };
    data.posts = [toPost(d.item, d.related.map((r) => r.slug)), ...d.related.map((r) => toPost(r))];
  } else if (a === "careers" && !b) {
    const jobs = await list("/jobs", ["jobs"]);
    Object.assign(data, { roles: jobs.map((j) => toRole(j)), stats: { roles: jobs.length } });
  } else if (a === "careers" && b !== "general") {
    const d = await apiGet(`/jobs/${q(b)}`, ["jobs"]);
    if (!d) return { notFound: true };
    data.roles = [toRole(d.item, d.related.map((r) => r.slug)), ...d.related.map((r) => toRole(r))];
  }
  return data;
}
