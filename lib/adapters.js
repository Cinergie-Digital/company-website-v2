import "server-only";
import { sanitizeHtml, htmlToText, indexHeadings } from "./sanitize";
import { PLAT } from "./site";

/* Map content API payloads to the compact shapes the page templates in lib/site.js render.
   Rich text is sanitised here, once, on the server. */
const day = (s) => String(s || "").slice(0, 10);
const robotsKey = (r) => (/nofollow/i.test(r || "") ? "nofollow" : /^noindex/i.test(r || "") ? "noindex" : "");
const platformLabel = (p) => p.platformLabel || (p.platforms || []).map((s) => (PLAT.find((x) => x.s === s) || {}).n).filter(Boolean).join(" and ") || "Cinergie Digital delivery";

function seoOf(p) {
  const s = p.seo || {};
  return { seoTitle: s.title || "", seoDesc: s.description || "", ogTitle: s.ogTitle || "", ogDesc: s.ogDescription || "", canonical: s.canonicalUrl || "", schema: s.schemaType || "", tags: s.tags || "" };
}

export function toPost(p, relSlugs = []) {
  const body = p.bodyHtml ? indexHeadings(sanitizeHtml(p.bodyHtml)) : { html: "", heads: [] };
  return {
    s: p.slug, t: p.title, tp: p.topic || "Insight", dt: day(p.publishedAt), mod: p.updatedAt, sf: p.summary, rt: p.readingMinutes || 4, author: p.author,
    html: body.html, x: body.heads.map((h) => [h, ""]), img: p.imageUrl, himg: p.headerImageUrl, alt: p.imageAlt || "", ogImage: p.headerImageUrl || p.imageUrl,
    robots: robotsKey(p.robots), relSlugs, ...seoOf(p),
  };
}

export function toCase(p, extra = {}) {
  const body = p.bodyHtml ? indexHeadings(sanitizeHtml(p.bodyHtml)) : { html: "", heads: [] };
  return {
    s: p.slug, t: p.title, ind: p.industry, sv: p.service, pk: p.platforms || [], pl: platformLabel(p), cl: p.client, tl: p.timeline, tm: p.team,
    f: (p.figures || []).map((f) => `${f.value}|${f.label}`), su: p.summary, dt: day(p.publishedAt), mod: p.updatedAt, author: p.author,
    html: body.html, secsH: body.heads, img: p.imageUrl, ogImage: p.imageUrl, robots: robotsKey(p.robots), ...seoOf(p), ...extra,
  };
}

export function toPoc(p) {
  return {
    s: p.slug, n: p.name, cat: p.category, st: p.format, stack: p.stack, d: p.description, p: p.proves || [], x: p.leavesOut || [], ind: p.industry, c: p.caseStudySlug || "",
    demo: p.demoUrl, img: p.imageUrl, scr: p.screens || [], showImg: p.showcaseImageUrl, eb: p.eyebrow || "", hd: p.headline || "", hl: p.highlights || [], feat: !!p.featured,
  };
}

/* job description: sanitised, bullet lists get the site's square bullets, headings get ids and the brand dot */
export function toRole(j, relSlugs = []) {
  const body = j.descriptionHtml ? indexHeadings(sanitizeHtml(j.descriptionHtml).replace(/<ul>/g, '<ul class="sq">')) : { html: "", heads: [] };
  const first = (j.descriptionHtml || "").match(/<p>([\s\S]*?)<\/p>/);
  return {
    s: j.slug, t: j.title, fn: j.category, ref: j.reference, sal: j.salary, exp: j.experience, dt: day(j.postedAt), mod: j.updatedAt, loc: j.location, type: j.employmentType,
    html: body.html, perks: j.perks || "", qs: (j.screeningSpec && j.screeningSpec.length ? j.screeningSpec : (j.screeningQuestions || []).map((t) => ({ question_text: t, answer_type: "Text" })))
      .map((q) => ({ t: q.question_text, type: q.answer_type, opts: q.options || [] })), ov: htmlToText(first ? first[1] : j.descriptionHtml || "").slice(0, 220), relSlugs,
  };
}
