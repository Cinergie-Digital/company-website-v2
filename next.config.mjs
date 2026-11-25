/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  output: "standalone",
  turbopack: { root: import.meta.dirname },
  trailingSlash: false,
  images: { unoptimized: true },
  /* the site's public URLs are /products, /about-us, /blogs and /demos (they match the existing live site so search rankings carry over);
     the first-draft addresses redirect permanently in case any were shared */
  async redirects() {
    return [
      { source: "/platforms", destination: "/products", permanent: true },
      { source: "/platforms/:slug", destination: "/products/:slug", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/insights", destination: "/blogs", permanent: true },
      { source: "/insights/:slug", destination: "/blogs/:slug", permanent: true },
      { source: "/proofs-of-concept", destination: "/demos", permanent: true },
      { source: "/proofs-of-concept/:slug", destination: "/demos/:slug", permanent: true },
    ];
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
    ];
    return [
      { source: "/:path*", headers: security },
      /* content-hashed files can be cached for a year; other assets are refreshed daily */
      { source: "/assets/embedded/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};
export default nextConfig;
