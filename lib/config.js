const url = (v, d) => String(v || d).replace(/\/$/, "");
export const SITE_URL = url(process.env.NEXT_PUBLIC_SITE_URL, "https://cinergiedigital.com");
/* Origin of the content API (served by the admin portal). Server-side only. */
export const ADMIN_API_URL = url(process.env.ADMIN_API_URL, "https://rm.cinergiedigital.com");
export const INTERNAL_API_KEY = process.env.INTERNAL_API_KEY || "";
export const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET || "";
export const SITE_NAME = "Cinergie Digital";
/* seconds a cached API response / rendered page may be served before it is refreshed */
export const REVALIDATE = 60;
/* origin that serves content images (S3 bucket or CloudFront). Used to open the connection early for faster image loads. */
export const IMAGE_ORIGIN = (() => { try { return process.env.IMAGE_CDN_URL ? new URL(process.env.IMAGE_CDN_URL).origin : ""; } catch { return ""; } })();
