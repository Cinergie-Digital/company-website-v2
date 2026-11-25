import { SITE_URL, REVALIDATE } from "@/lib/config";
import { apiGet } from "@/lib/api";
import * as S from "@/lib/site";

export const revalidate = 300;

const STATIC = ["", "services", "industries", "products", "case-studies", "demos", "blogs", "careers", "careers/general", "about-us", "contact", "privacy"];

/* Static pages plus every published job, insight, case study and proof of concept, with real last-modified dates. */
export default async function sitemap() {
  let db = { jobs: [], insights: [], caseStudies: [], pocs: [] };
  try { db = (await apiGet("/sitemap", ["jobs", "insights", "case-studies", "pocs"])) || db; }
  catch (e) { console.error("[sitemap]", e.message); }
  const entry = (path, { lastModified, changeFrequency, priority }) => ({ url: `${SITE_URL}${path ? "/" + path : ""}`, lastModified, changeFrequency, priority });
  const dated = (base, items, changeFrequency, priority) =>
    items.filter((x) => !x.noindex).map((x) => entry(`${base}/${x.slug}`, { lastModified: new Date(x.updatedAt || x.publishedAt), changeFrequency, priority }));
  return [
    ...STATIC.map((p) => entry(p, { changeFrequency: p === "" || !p.includes("/") ? "weekly" : "monthly", priority: p === "" ? 1 : 0.8 })),
    ...S.SERVICES.map((x) => entry(`services/${x.s}`, { changeFrequency: "monthly", priority: 0.7 })),
    ...S.IND.map((x) => entry(`industries/${x.s}`, { changeFrequency: "monthly", priority: 0.7 })),
    ...S.PLAT.map((x) => entry(`products/${x.s}`, { changeFrequency: "monthly", priority: 0.6 })),
    ...dated("case-studies", db.caseStudies, "monthly", 0.7),
    ...dated("demos", db.pocs, "monthly", 0.6),
    ...dated("blogs", db.insights, "monthly", 0.6),
    ...dated("careers", db.jobs, "weekly", 0.6),
  ];
}
