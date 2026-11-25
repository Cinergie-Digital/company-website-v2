"use client";
import { applyContent } from "@/lib/site";

/* Applies the server-loaded content to the client copy of the site data during render, so the
   interactive filters (careers, insights, case studies, proofs of concept) list what the HTML shows. */
export default function ContentSync({ data }) {
  applyContent(data);
  return null;
}
