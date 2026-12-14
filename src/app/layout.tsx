import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_ORIGIN } from "@/lib/i18n";
import WikiStats from "@/components/WikiStats";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "LGNSWiki — Open Encyclopedia, Glossary & Anti-Scam Handbook for LGNS, AiLGNS & Anubis Chain",
    template: "%s — LGNSWiki",
  },
  description:
    "Independent multilingual documentation encyclopedia, A–Z glossary, verified contract reference, and anti-phishing handbook for Origin DeFi LGNS, AiLGNS, and Anubis Chain (ID 6714).",
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${SITE_ORIGIN}/`,
    languages: {
      "x-default": `${SITE_ORIGIN}/en/`,
      "zh-Hans": `${SITE_ORIGIN}/zh/`,
      en: `${SITE_ORIGIN}/en/`,
      ko: `${SITE_ORIGIN}/ko/`,
      hi: `${SITE_ORIGIN}/hi/`,
    },
    types: { "application/atom+xml": `${SITE_ORIGIN}/feed.xml` },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <link rel="llms" href="/llms.txt" />
        <link rel="alternate" type="text/plain" hrefLang="zh-Hans" href="/llms-zh.txt" />
        <link rel="alternate" type="text/plain" hrefLang="en" href="/llms-en.txt" />
        <link rel="alternate" type="text/plain" hrefLang="ko" href="/llms-ko.txt" />
        <link rel="alternate" type="text/plain" hrefLang="hi" href="/llms-hi.txt" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
        <WikiStats />
      </body>
    </html>
  );
}
