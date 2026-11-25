# Website

Next.js (App Router) marketing site. All editable content (jobs, insights, case studies, proofs of concept, navigation entries) comes from the content API served by `../admin-portal`; nothing editable is hard-coded.

- `lib/api.js`: fetches the API (cached 60 s, tagged for on-demand purge). `ApiUnavailable` means the API is down; "not found" and "empty" are separate outcomes.
- `lib/content.js`: decides which API calls each URL needs. The slug in the URL drives the detail calls.
- `lib/adapters.js`: maps API payloads to the template shapes and sanitises rich text.
- `lib/site.js`: page templates (design unchanged). `applyContent()` swaps in the data right before a synchronous render.
- `app/api/applications`, `app/api/contact`: server-side proxies for the forms (rate limit, shared key, API origin stays private).
- `app/api/revalidate`: called by the admin portal after publishing.
- `lib/seo.js`, `app/sitemap.js`, `app/robots.js`: SEO. See `SEO.md`.

```bash
cp .env.example .env.local   # then edit
npm i && npm run dev
```

Behaviour: missing content is a 404 with one shared message; an empty list shows a message instead of cards; an unreachable API shows "Something went wrong" (`app/error.js`), and previously cached pages keep being served.
