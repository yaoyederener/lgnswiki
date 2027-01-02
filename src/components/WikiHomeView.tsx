import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookMarked, Compass, ShieldAlert } from "lucide-react";
import { getEntries, getGlossary } from "@/lib/data";
import { PRODUCT_CATEGORY_LABELS, getProducts } from "@/lib/products";
import { AILGNS_ORIGIN, PULSE_ORIGIN, SITE_ORIGIN, WIKI_UI, type Lang } from "@/lib/i18n";
import { WikiShell } from "./WikiShell";
import { WikiSearch } from "./WikiSearch";

export function WikiHomeView({ lang }: { lang: Lang }) {
  const t = WIKI_UI[lang];
  const entries = getEntries();
  const terms = getGlossary();
  const products = getProducts();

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
            <WikiSearch lang={lang} entries={entries} terms={terms} products={products} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/${lang}/products/`} className="wk-btn-primary">
              <Compass className="h-4 w-4" aria-hidden="true" />
              {t.navProducts}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={`/${lang}/lab/`} className="wk-btn-ghost">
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
              href={`${AILGNS_ORIGIN}/?from=lgnswiki#/scan`}
              target="_blank"
              rel="noopener noreferrer"
              className="wk-btn-ghost"
            >
              ailgns.dev #/scan
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Featured 10 Interactive Web3 Encyclopedia & Research Products */}
          <section className="mt-10 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)]/35 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--wk-cobalt)]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  {t.productsBadge}
                </div>
                <h2 className="mt-1 text-lg font-bold text-[var(--wk-ink)]">{t.productsTitle}</h2>
              </div>
              <Link
                href={`/${lang}/products/`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--wk-cobalt)] no-underline hover:underline"
              >
                {t.productsAllBtn}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {products.map((p, idx) => (
                <Link
                  key={p.slug}
                  href={`/${lang}/products/${p.slug}/`}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--wk-border)] bg-white p-3.5 no-underline transition-colors hover:border-[var(--wk-cobalt)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[var(--wk-cobalt)]">
                        {PRODUCT_CATEGORY_LABELS[lang][p.category]}
                      </span>
                      <span className="font-mono-code text-[var(--wk-ink-subtle)]">
                        #{String(idx + 1).padStart(2, "0")} · {p.benchmark}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-start justify-between gap-2 text-sm font-bold text-[var(--wk-ink)] group-hover:text-[var(--wk-cobalt)]">
                      <span>{p.locales[lang].shortTitle}</span>
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--wk-ink-muted)]">
                      {p.locales[lang].tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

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
                href={`${AILGNS_ORIGIN}/?from=lgnswiki#/otc`}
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
