import "./globals.css";
import * as S from "@/lib/site";
import Shell from "@/components/Shell";
import { SITE_URL } from "@/lib/config";
import { orgLd } from "@/lib/seo";
import { loadNav } from "@/lib/content";
import { IMAGE_ORIGIN } from "@/lib/config";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Cinergie Digital · One partner from strategy to steady state", template: "%s" },
  description: "Data-led advisory, modern engineering, and managed services with ROI you can measure.",
  applicationName: "Cinergie Digital",
  icons: { icon: "/assets/embedded/fa3eb55371.svg" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
};
export const viewport = { width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }) {
  const nav = await loadNav();
  return (
    <html lang="en">
      <head>
        {IMAGE_ORIGIN && <link rel="preconnect" href={IMAGE_ORIGIN} />}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        <header className="nav" id="nav" dangerouslySetInnerHTML={{ __html: S.navHtml(nav) }} />
        <div className="drawer" id="drawer" aria-hidden="true" dangerouslySetInnerHTML={{ __html: S.drawerHtml(nav) }} />
        {children}
        <footer className="foot" id="foot" dangerouslySetInnerHTML={{ __html: S.FOOT_HTML }} />
        <div className="mbar" id="mbar">
          <button className="btn" type="button" data-act="toform">Apply for this role</button>
        </div>
        <div className="toast" id="toast" role="status" />
        <Shell />
      </body>
    </html>
  );
}
