import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_ORIGIN } from "@/lib/i18n";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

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
    <html lang="en" className={`${jakarta.variable} ${plexMono.variable}`}>
      <head>
        <link rel="llms" href="/llms.txt" />
        <link rel="alternate" type="text/plain" hrefLang="zh-Hans" href="/llms-zh.txt" />
        <link rel="alternate" type="text/plain" hrefLang="en" href="/llms-en.txt" />
        <link rel="alternate" type="text/plain" hrefLang="ko" href="/llms-ko.txt" />
        <link rel="alternate" type="text/plain" hrefLang="hi" href="/llms-hi.txt" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
