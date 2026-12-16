import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookMarked, ShieldAlert } from "lucide-react";
import { getEntries, getGlossary } from "@/lib/data";
import { AILGNS_ORIGIN, PULSE_ORIGIN, SITE_ORIGIN, WIKI_UI, type Lang } from "@/lib/i18n";
import { WikiShell } from "./WikiShell";
import { WikiSearch } from "./WikiSearch";

export function WikiHomeView({ lang }: { lang: Lang }) {
  const t = WIKI_UI[lang];
  const entries = getEntries();
  const terms = getGlossary();

  const sections = [
    { key: "basics", title: t.secBasics },
    { key: "chain", title: t.secChain },
    { key: "trading", title: t.secTrading },
    { key: "security", title: t.secSecurity },
  ] as const;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: "LGNSWiki",
        description: t.siteDesc,
        inLanguage: ["zh-Hans", "en", "ko", "hi"],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#org`,
        name: "LGNSWiki Open Documentation",
        url: `${SITE_ORIGIN}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WikiShell lang={lang} activeNav="home">
        <div className="max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--wk-ink)] sm:text-4xl">
            {t.homeTitle}
          </h1>
          <p data-speakable="true" className="mt-3 text-base text-[var(--wk-ink-muted)]">
            {t.homeSubtitle}
          </p>

          <div className="mt-6">
            <WikiSearch lang={lang} entries={entries} terms={terms} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/${lang}/lab/`} className="wk-btn-primary">
              {lang === "zh" ? "AI 安全与税务交互实验室" : "AI Security & Tax Lab"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={`/${lang}/security/`} className="wk-btn-ghost">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              {t.navSecurity}
            </Link>
            <Link href={`/${lang}/glossary/`} className="wk-btn-ghost">
              <BookMarked className="h-4 w-4" aria-hidden="true" />
              {t.navGlossary} ({terms.length})
            </Link>
            <a
              href={`${AILGNS_ORIGIN}/#/scan?from=wk_home`}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="wk-btn-ghost"
            >
              ailgns.dev #/scan
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* 4 Encyclopedia Chapters */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {sections.map((sec) => {
              const items = entries.filter((e) => e.section === sec.key);
              return (
                <section
                  key={sec.key}
                  className="rounded-xl border border-[var(--wk-border)] bg-white p-5"
                >
                  <h2 className="text-base font-bold text-[var(--wk-ink)]">{sec.title}</h2>
                  <ul className="mt-3 divide-y divide-[var(--wk-border)]">
                    {items.map((item) => (
                      <li key={item.slug} className="py-2.5 first:pt-0 last:pb-0">
                        <Link
                          href={`/${lang}/wiki/${item.slug}/`}
                          className="group flex items-start justify-between gap-2 text-sm font-medium text-[var(--wk-cobalt)] no-underline hover:underline"
                        >
                          <span>{item.locales[lang].title}</span>
                          <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* Cross-reference Companion Box */}
          <section className="mt-10 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-5">
            <h2 className="text-sm font-bold text-[var(--wk-ink)]">{t.refsTitle}</h2>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <a
                href={`${AILGNS_ORIGIN}/#/otc`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--wk-cobalt)] no-underline hover:underline"
              >
                {t.openAction}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="text-[var(--wk-border-strong)]">|</span>
              <a
                href={`${PULSE_ORIGIN}/${lang}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--wk-ink)] no-underline hover:underline"
              >
                {t.liveDataLink}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>
        </div>
      </WikiShell>
    </>
  );
}
