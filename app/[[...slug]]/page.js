import { notFound } from "next/navigation";
import * as S from "@/lib/site";
import { loadContent } from "@/lib/content";
import { metadataFor, jsonLdFor } from "@/lib/seo";
import { REVALIDATE } from "@/lib/config";
import ContentSync from "@/components/ContentSync";

export const revalidate = 60; // seconds; must be a literal for Next (keep in sync with REVALIDATE in lib/config.js)
export const dynamicParams = true;

const norm = (slug) => (slug || []).map(decodeURIComponent).join("/");
const is404 = (out) => /^Page not found/.test(out.t);

/* Only pages that need no database content are built ahead of time, so a build never depends on the API.
   Everything else renders on first request and is then cached and refreshed (ISR). */
export function generateStaticParams() {
  return ["about-us", "contact", "privacy", "products", "industries", "careers/general"].map((p) => ({ slug: p.split("/") }));
}

/* Resolve the route once per call: load content, then render synchronously so concurrent requests cannot interleave. */
async function render(path) {
  const data = await loadContent(path);
  if (data.notFound) return { missing: true };
  return { data, out: S.renderPage(data, path) };
}

export async function generateMetadata({ params }) {
  const path = norm((await params).slug);
  const r = await render(path);
  /* thrown here (not only in Page) so the 404 is decided before the response starts streaming and the not-found page is real HTML */
  if (r.missing || is404(r.out)) notFound();
  return metadataFor(path, r.out.t);
}

export default async function Page({ params }) {
  const path = norm((await params).slug);
  const r = await render(path);
  if (r.missing || is404(r.out)) notFound();
  const ld = jsonLdFor(path, r.out.t);
  return (
    <>
      <ContentSync data={r.data} />
      <main id="app" data-tr={r.out.tr ? "1" : "0"} data-bar={r.out.bar ? "1" : "0"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: r.out.h }} />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
    </>
  );
}
