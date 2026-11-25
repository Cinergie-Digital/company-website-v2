/* Allow-list HTML sanitiser for admin-authored rich text. Dependency-free; runs on the server. */
const ALLOWED = new Set(["p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "b", "em", "i", "u", "a", "br", "blockquote", "code", "pre", "figure", "figcaption", "img"]);
const SAFE_URL = /^(https?:|mailto:|tel:|\/|#)/i;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function sanitizeHtml(html) {
  html = String(html || "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|object|embed|svg|math)[\s\S]*?<\/\1\s*>/gi, "");
  html = html.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, (m, tag, attrs) => {
    tag = tag.toLowerCase();
    const close = m.startsWith("</");
    if (tag === "div" || tag === "span" || tag === "font") return close ? (tag === "div" ? "</p>" : "") : (tag === "div" ? "<p>" : "");
    if (!ALLOWED.has(tag)) return "";
    if (close) return `</${tag}>`;
    if (tag === "a") {
      const h = /href\s*=\s*("([^"]*)"|'([^']*)')/i.exec(attrs);
      const url = h ? (h[2] ?? h[3]).trim() : "";
      if (!SAFE_URL.test(url)) return "<a>";
      const external = /^https?:/i.test(url);
      return `<a href="${esc(url)}"${external ? ' rel="noopener noreferrer" target="_blank"' : ""}>`;
    }
    if (tag === "img") {
      const attr = (n) => { const m = new RegExp(`\\b${n}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i").exec(attrs); return m ? (m[2] ?? m[3]).trim() : ""; };
      const src = attr("src");
      if (!SAFE_URL.test(src) || /^(mailto|tel|#)/i.test(src)) return "";
      const dim = (n) => { const v = attr(n); return /^\d{1,5}$/.test(v) && +v > 0 ? ` ${n}="${v}"` : ""; };
      return `<img src="${esc(src)}" alt="${esc(attr("alt"))}"${dim("width")}${dim("height")} loading="lazy" decoding="async">`;
    }
    return `<${tag}>`;
  });
  /* nested <p><p> produced by div conversion, empty paragraphs */
  html = html.replace(/<p>\s*(<p>)/g, "$1").replace(/(<\/p>)\s*<\/p>/g, "$1").replace(/<p>\s*(<br>)?\s*<\/p>/g, "");
  return html.trim();
}

export const htmlToText = (html) => String(html || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

/* give every <h2> an id (s0, s1, …) matching the table of contents and return the headings */
export function indexHeadings(html) {
  const heads = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    const i = heads.length;
    const text = htmlToText(inner);
    heads.push(text);
    return `<h2 id="s${i}">${inner.replace(/\.$/, "")}<span class="dot">.</span></h2>`;
  });
  return { html: out, heads };
}
