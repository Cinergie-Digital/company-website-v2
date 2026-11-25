import * as S from "@/lib/site";

export const metadata = { title: "Page not found · Cinergie Digital", robots: { index: false, follow: false } };

/* One message for anything that does not exist: unknown pages, jobs, insights, case studies and proofs of concept. */
export default function NotFound() {
  return <main id="app" data-tr="0" data-bar="0" dangerouslySetInnerHTML={{ __html: S.resolve("__not-found__").h }} />;
}
