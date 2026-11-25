import { SITE_URL, SITE_NAME } from "./config";
import * as S from "./site";

/* long headlines are cut at a word boundary so the brand suffix survives in search results (the full headline stays on the page and in og:title) */
function fitTitle(t, max = 62) {
  const suffix = ` · ${SITE_NAME}`;
  if (t.length <= max || !t.endsWith(suffix)) return t;
  const room = max - suffix.length, head = t.slice(0, -suffix.length);
  const cut = head.slice(0, room + 1).replace(/\s+\S*$/, "").replace(/[,:;\s-]+$/, "");
  return cut + suffix;
}
const DEFAULT_OG = "/assets/og-default.png";
const DEFAULT_DESC = "Cinergie Digital is a data-led advisory, engineering and managed services partner in Dubai, from strategy to steady state, with ROI you can measure.";
const STATIC_DESC = {
  services: "Advisory, build and run services from Cinergie Digital: data strategy, application development, modernisation, AI and automation, integration, QA and DevOps, managed services and engineering teams.",
  industries: "Industries Cinergie Digital serves: banking and insurance, transport and logistics, healthcare, retail and ecommerce, and enterprise delivery.",
  products: "Technology platforms Cinergie Digital implements and runs: Akinon, TIBCO, Nintex, SingleStore, BCT and PeopleStrong.",
  "case-studies": "Case studies with the numbers: outcomes Cinergie Digital delivered for airlines, banks, logistics networks and enterprises.",
  demos: "Working software, not slideware. Live proofs of concept and walkthroughs built by Cinergie Digital engineers.",
  blogs: "What Cinergie Digital is learning on live programmes: aviation, data, automation, AI and operating models.",
  careers: "Open roles at Cinergie Digital in Dubai: project management, engineering, data, business analysis, QA and support.",
  "about-us": "About Cinergie Digital, an enterprise IT services partner in Dubai delivering from strategy to steady state.",
  contact: "Talk to Cinergie Digital about advisory, delivery, managed services or resource augmentation. We reply within one working day, from a named person in our Dubai office.",
  privacy: "How Cinergie Digital collects, uses and protects personal data.",
  "careers/general": "Send your CV to Cinergie Digital. We match it to the next role that fits.",
};

const trim = (s, n = 160) => {
  s = String(s || "").replace(/\s+/g, " ").trim();
  return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…";
};
const abs = (p) => (/^https?:/.test(p) ? p : SITE_URL + (p.startsWith("/") ? p : "/" + p));

/* description + og image + type for a route */
export function describe(path) {
  const parts = path.split("/").filter(Boolean);
  const [a, b] = parts;
  let description = STATIC_DESC[path] || DEFAULT_DESC, image = null, type = "website", entity = null, robots = null;
  if (a === "services" && b) { entity = S.by(S.SERVICES, b); if (entity) description = entity.l + " " + entity.d.map((x) => x[0]).join(", ") + "."; }
  else if (a === "industries" && b) { entity = S.by(S.IND, b); if (entity) description = entity.lead; }
  else if (a === "products" && b) { entity = S.by(S.PLAT, b); if (entity) description = entity.t + " " + entity.b[0]; }
  else if (a === "case-studies" && b) { entity = S.by(S.CASES, b); if (entity) { description = entity.seoDesc || entity.su; image = entity.ogImage; type = "article"; robots = entity.robots; } }
  else if (a === "demos" && b) { entity = S.by(S.POCS, b); if (entity) { description = entity.d; image = entity.img; } }
  else if (a === "blogs" && b) { entity = S.by(S.POSTS, b); if (entity) { description = entity.seoDesc || entity.sf; image = entity.ogImage; type = "article"; robots = entity.robots; } }
  else if (a === "careers" && b && b !== "general") { entity = S.by(S.ROLES, b); if (entity) description = `${entity.t} at Cinergie Digital, ${S.locShort(entity.loc)}. ${entity.ov}`; }
  return { description: trim(description), image: abs(image || DEFAULT_OG), type, entity, robots };
}

export function metadataFor(path, title) {
  const d = describe(path);
  const url = abs("/" + path.replace(/^\/+/, ""));
  const ogTitle = (d.entity && (d.entity.ogTitle)) || title;
  const ogDesc = (d.entity && d.entity.ogDesc) || d.description;
  const md = {
    title: d.entity && !d.entity.seoTitle ? fitTitle(title) : d.entity && d.entity.seoTitle ? (/Cinergie Digital$/.test(d.entity.seoTitle) ? d.entity.seoTitle : `${d.entity.seoTitle} · ${SITE_NAME}`) : title,
    description: d.description,
    alternates: { canonical: (d.entity && d.entity.canonical) || url },
    openGraph: {
      type: d.type, url, siteName: SITE_NAME, title: ogTitle, description: ogDesc, locale: "en_GB",
      images: [{ url: d.image, width: 1200, height: 630 }],
      ...(d.type === "article" && d.entity && d.entity.dt ? { publishedTime: d.entity.dt, ...(d.entity.mod ? { modifiedTime: d.entity.mod } : {}) } : {}),
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDesc, images: [d.image] },
  };
  if (!d.entity && /^careers\/general$|^__/.test(path)) md.robots = { index: true, follow: true };
  if (d.robots === "noindex") md.robots = { index: false, follow: true };
  else if (d.robots === "nofollow") md.robots = { index: false, follow: false };
  return md;
}

const CRUMB = { services: "Services", industries: "Industries", products: "Platforms", "case-studies": "Case studies", demos: "Proofs of concept", blogs: "Insights", careers: "Careers", "about-us": "About", contact: "Contact", privacy: "Privacy" };

export function jsonLdFor(path, title) {
  const d = describe(path);
  const url = abs("/" + path);
  const parts = path.split("/").filter(Boolean);
  const g = [];
  if (parts.length) {
    const items = [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" }];
    if (CRUMB[parts[0]]) items.push({ "@type": "ListItem", position: 2, name: CRUMB[parts[0]], item: abs("/" + parts[0]) });
    if (parts[1]) items.push({ "@type": "ListItem", position: 3, name: title.replace(/ · Cinergie Digital$/, ""), item: url });
    g.push({ "@type": "BreadcrumbList", itemListElement: items });
  }
  const e = d.entity;
  if (parts[0] === "blogs" && e) {
    g.push({
      "@type": e.schema === "Article" ? "Article" : "BlogPosting", headline: e.t, description: d.description,
      datePublished: e.dt, dateModified: e.mod || e.dt, image: [d.image], mainEntityOfPage: url, inLanguage: "en",
      author: { "@type": "Person", name: e.author || SITE_NAME }, publisher: { "@id": SITE_URL + "/#org" },
      keywords: e.tags || undefined, articleSection: e.tp,
    });
  } else if (parts[0] === "case-studies" && e) {
    g.push({
      "@type": "Article", headline: e.t, description: d.description, image: [d.image], mainEntityOfPage: url, inLanguage: "en",
      datePublished: e.dt || undefined, dateModified: e.mod || e.dt || undefined, author: { "@id": SITE_URL + "/#org" }, publisher: { "@id": SITE_URL + "/#org" },
      about: e.cl || undefined,
    });
  } else if (parts[0] === "services" && e) {
    g.push({ "@type": "Service", name: e.n, description: e.l, provider: { "@id": SITE_URL + "/#org" }, areaServed: "Middle East", url });
    if (e.q && e.q.length) g.push({ "@type": "FAQPage", mainEntity: [...e.q, ...S.SHARED_FAQ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  } else if (parts[0] === "careers" && e) {
    g.push(jobPosting(e, url));
  } else if (parts[0] === "contact") {
    g.push({ "@type": "ContactPage", name: title, url });
  }
  return g.length ? { "@context": "https://schema.org", "@graph": g } : null;
}

/* JobPosting for Google for Jobs. Salary is parsed from bands such as "AED 14,000–17,000" (per month). */
function jobPosting(e, url) {
  const posted = new Date(e.dt);
  const valid = new Date(posted.getTime() + 90 * 864e5);
  const m = String(e.sal || "").match(/^([A-Z]{3})\s*([\d,]+)(?:\s*[–-]\s*([\d,]+))?/);
  const n = (x) => Number(String(x).replace(/,/g, ""));
  const pk = /lahore|pakistan/i.test(e.loc), locality = pk ? "Lahore" : "Dubai";
  return {
    "@type": "JobPosting", title: e.t, description: e.html || `<p>${e.ov}</p>`, datePosted: e.dt, validThrough: valid.toISOString(), employmentType: /part/i.test(e.type) ? "PART_TIME" : "FULL_TIME",
    directApply: true, url, identifier: { "@type": "PropertyValue", name: SITE_NAME, value: e.ref }, industry: "Information technology", occupationalCategory: e.fn,
    hiringOrganization: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL, logo: SITE_URL + "/assets/logo.png" },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: locality, addressCountry: pk ? "PK" : "AE" } },
    ...(m ? { baseSalary: { "@type": "MonetaryAmount", currency: m[1], value: { "@type": "QuantitativeValue", unitText: "MONTH", ...(m[3] ? { minValue: n(m[2]), maxValue: n(m[3]) } : { value: n(m[2]) }) } } } : {}),
  };
}

export const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": SITE_URL + "/#org", name: "Cinergie Digital", url: SITE_URL, logo: SITE_URL + "/assets/logo.png",
      address: { "@type": "PostalAddress", streetAddress: "Office 1701, The Binary, Al Abraj Street, Business Bay", addressLocality: "Dubai", addressCountry: "AE" },
      email: "info@cinergiedigital.com", telephone: "+97145514344",
      sameAs: ["https://www.linkedin.com/company/cinergie-digital", "https://x.com/cinergiedigital", "https://www.facebook.com/cinergiedigital.official", "https://www.instagram.com/cinergiedigital/"],
    },
    { "@type": "WebSite", "@id": SITE_URL + "/#site", url: SITE_URL, name: "Cinergie Digital", publisher: { "@id": SITE_URL + "/#org" }, inLanguage: "en" },
  ],
};

export { abs };
