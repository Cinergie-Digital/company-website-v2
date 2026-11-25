# SEO review: customer-facing website

Reviewed against the running site (11 representative page types, plus `robots.txt` and `sitemap.xml`).

## What was already good
- Server-rendered HTML for every page (content is visible to crawlers without JavaScript), one `<h1>` per page, canonical URL on every page.
- Unique titles and meta descriptions per page, Open Graph and Twitter tags, `BreadcrumbList`, `Organization`, `WebSite`, `Service`, `FAQPage`, `Article` and `ContactPage` structured data.
- Crawlable internal links (rows and cards are real `<a>` elements), no filter URLs that could create duplicate content.

## Changed in this revamp
| Area | Change | Why |
|---|---|---|
| Sitemap | Built from the database: every published job, insight, case study and proof of concept with its real last-modified date. `noindex` items are excluded. Previously a static list with a fixed date. | New content is discoverable the moment it is published; accurate `lastmod` helps recrawling. |
| robots.txt | `Disallow: /api/`. | Keeps API endpoints out of the index. |
| Job pages | Richer `JobPosting`: `validThrough`, `employmentType`, `directApply`, `identifier`, structured `baseSalary` (parsed from the band, per month), country-aware `jobLocation`. | Eligibility for Google for Jobs rich results. |
| Social sharing | Every page now has an `og:image` (1200×630 default card) and `summary_large_image` Twitter cards; articles carry `modifiedTime`. | Pages without an image previously shared as a bare link. |
| Titles | Long headlines (a case study title was 109 characters) are cut at a word boundary so the brand suffix survives in results. Home and contact descriptions lengthened (85 and 79 characters before). | Avoids truncated SERP titles and thin descriptions. |
| Organization logo | PNG logo (`/assets/logo.png`) for structured data. | Google does not accept SVG logos. |
| Hero image | Article header image loads eagerly with `fetchpriority="high"`; other images stay lazy. | Better Largest Contentful Paint on article pages. |
| 404 / empty states | Missing content returns HTTP 404 with `noindex`; empty lists return 200 with an explanatory message (not a blank page). | No soft-404s, no thin empty pages indexed as errors. |
| Caching | Fingerprinted assets cached for a year, other assets for a day (they were all "immutable" although file names are not hashed, which would have kept stale images in browsers). Pages are cached and refreshed every 60 seconds, or immediately when content is published. | Fast responses without stale content. |
| Security headers | HSTS, `nosniff`, referrer policy, frame and permissions policies. | Trust signals and hardening. |
| Admin | SEO fields for every post (title, description, tags, OG, canonical, robots, schema) are stored and used by the site. | Editors control search appearance per page. |

## Recommended next (not changed: they affect design assets or need decisions)
1. **Image weight.** `public/assets/img` is 5.2 MB of PNG. Convert to WebP/AVIF and add explicit `srcset` sizes; this is the biggest remaining Core Web Vitals win.
2. **Fonts.** Google Fonts is loaded from a third-party origin. Self-hosting the font files removes a render-blocking request and a privacy dependency.
3. **Alt text.** Decorative images use `alt=""` (valid). Review the logo grid on Home and About and give each client or partner logo a descriptive alt if the names are meant to be searchable.
4. **Search Console.** Submit `/sitemap.xml`, and monitor Enhancements for JobPosting and Article.
5. **Content.** Case study and insight meta descriptions fall back to the summary. Writing a 120 to 160 character description per post in the admin portal will improve click-through.
6. **Known framework behaviour (also in the original site).** For addresses that do not exist, the server sends the correct 404 status and `noindex`, but the visible 404 message is drawn by JavaScript after load. Search engines are unaffected; visitors without JavaScript see a blank page.

---

# Update: images in S3, editor images, published rich text

Re-audited the running site after the second round of changes (11 page types: one `<h1>` each, canonical and `og:image` everywhere, titles 24 to 60 characters, descriptions 106 to 158; structured data valid per page type).

## Changed
| Area | Change | Why |
|---|---|---|
| Content images | Served from S3 (or CloudFront) with `Cache-Control: public, max-age=31536000, immutable`; every file name is unique, so a replaced picture never serves stale. | Fast repeat visits and CDN-friendly caching. |
| Early connection | `<link rel="preconnect">` to the image host (`IMAGE_CDN_URL`). | Shorter wait before the first image paints. |
| Images inside articles | The editor records `width`/`height` (read from the file) and requires a description (ALT text) in the insert dialog; the site renders them with `loading="lazy"` and `decoding="async"`. | No layout shift (CLS), accessible images, image-search friendly. |
| Article layout | `h2`, `h3`, `h4` styled and sized per level, images scale to the column, long words and URLs wrap. Articles without a featured image no longer show a placeholder graphic, and proof-of-concept pages show only the screenshots that exist. | No overflow on phones, no stock imagery standing in for the real content. |
| Heading structure | Editors can now create sub-headings (`h3`, `h4`) beneath each `h2`, and turn a heading back into text. | Better document outline for search engines and screen readers. |
| `og:image` | Uses the article's own S3 image (absolute URL). | Correct social previews. |

## Still recommended
1. **Image size.** Ask editors to upload WebP or JPG around 1600 px wide. The editor accepts WebP; CloudFront compression is on by default. The old PNG files in `website/public/assets/img` are no longer used and can be deleted after `npm run s3:import-images`.
2. **Fonts.** Self-host the three font families (removes a render-blocking third-party request).
3. **Image sitemap.** Add `images` entries to `sitemap.xml` for case studies and insights once the content team is producing original diagrams worth indexing.
4. **Search Console.** Submit the sitemap, then watch Page indexing and the Job postings and Article enhancement reports.

---

# Update: URL structure matches the live site

| Section | Public URL now | Before this change (first revamp draft) |
|---|---|---|
| Platforms | `/products`, `/products/<slug>` | `/platforms` |
| About | `/about-us` | `/about` |
| Insights | `/blogs`, `/blogs/<slug>` | `/insights` |
| Proofs of concept | `/demos`, `/demos/<slug>` | `/proofs-of-concept` |

Unchanged: `/`, `/services`, `/industries`, `/case-studies`, `/careers`, `/contact`, `/privacy`.

- Matching the addresses of the existing website means search engines see the same URLs and keep the rankings they already have; nothing has to be re-indexed.
- Canonical tags, Open Graph URLs, breadcrumbs (`BreadcrumbList`), `Article`/`BlogPosting` structured data, `sitemap.xml`, the navigation, footer and every in-page link use the new paths. A crawl of the main pages found no link to an old path and no broken internal link.
- The old draft addresses answer with a permanent redirect (HTTP 308, treated by Google like 301) to the new ones, in case any were bookmarked or shared (`next.config.mjs`).
- The admin portal's search-result preview shows the real `/blogs/...` address.
- Visible link labels (for example "Insights", "Platforms") are unchanged; only the addresses changed.

## Also fixed (usability signals that feed rankings)
- **Hero animation covering the buttons on tablets** (stacked layout, about 770 to 1040px wide): the scroll effect moved the map up over "Talk to us" / "See the proof". The effect now only runs when the map sits beside the text, and the buttons are always layered above it.
- **Phones, Advise / Build / Run cards:** one 340px square per row (3,500px of scrolling) became two compact columns (about 920px). Less scrolling and tap-target friendly.
