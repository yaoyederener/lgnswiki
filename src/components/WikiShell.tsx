import Link from "next/link";
import { ArrowUpRight, BookMarked, BookOpen, Compass, FlaskConical, ShieldAlert } from "lucide-react";
import { getEntries } from "@/lib/data";
import { getProducts } from "@/lib/products";
import { AILGNS_ORIGIN, LANGS, LANG_META, PULSE_ORIGIN, WIKI_UI, type Lang } from "@/lib/i18n";

interface WikiShellProps {
  lang: Lang;
  activeNav: "home" | "products" | "glossary" | "security" | "lab" | "entry";
  activeSlug?: string;
  children: React.ReactNode;
}

export function WikiShell({ lang, activeNav, activeSlug, children }: WikiShellProps) {
  const t = WIKI_UI[lang];
  const entries = getEntries();
  const products = getProducts();
  const labLabel = lang === "zh" ? "AI 安全实验室" : lang === "ko" ? "AI 랩" : lang === "hi" ? "AI लैब" : "AI Lab";

  const groups = [
    { key: "basics", label: t.secBasics },
    { key: "chain", label: t.secChain },
    { key: "trading", label: t.secTrading },
    { key: "security", label: t.secSecurity },
  ] as const;

  function langHref(target: Lang) {
    if (activeNav === "products" && activeSlug) return `/${target}/products/${activeSlug}/`;
    if (activeNav === "products") return `/${target}/products/`;
    if (activeNav === "glossary") return `/${target}/glossary/`;
    if (activeNav === "security") return `/${target}/security/`;
    if (activeNav === "lab" && activeSlug) return `/${target}/lab/${activeSlug}/`;
    if (activeNav === "lab") return `/${target}/lab/`;
    if (activeNav === "entry" && activeSlug) return `/${target}/wiki/${activeSlug}/`;
    return `/${target}/`;
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top Documentation Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--wk-border)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-5">
            <Link
              href={`/${lang}/`}
              className="flex items-center gap-2 text-[var(--wk-ink)] no-underline"
            >
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect width="28" height="28" rx="6" fill="#1D4ED8" />
                <path
                  d="M6.5 8.5C8.5 7.5 11.5 7.5 14 9C16.5 7.5 19.5 7.5 21.5 8.5V20C19.5 19 16.5 19 14 20.5C11.5 19 8.5 19 6.5 20V8.5Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M14 9V20.5" stroke="#BFDBFE" strokeWidth="1.6" />
              </svg>
              <span className="text-base font-bold tracking-tight">LGNSWiki</span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              <Link
                href={`/${lang}/`}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium no-underline ${
                  activeNav === "home" || activeNav === "entry"
                    ? "bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)]"
                    : "text-[var(--wk-ink-muted)] hover:text-[var(--wk-ink)]"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {t.navWiki}
              </Link>
              <Link
                href={`/${lang}/products/`}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium no-underline ${
                  activeNav === "products"
                    ? "bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)]"
                    : "text-[var(--wk-ink-muted)] hover:text-[var(--wk-cobalt)]"
                }`}
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                {t.navProducts}
              </Link>
              <Link
                href={`/${lang}/glossary/`}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium no-underline ${
                  activeNav === "glossary"
                    ? "bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)]"
                    : "text-[var(--wk-ink-muted)] hover:text-[var(--wk-ink)]"
                }`}
              >
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                {t.navGlossary}
              </Link>
              <Link
                href={`/${lang}/security/`}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium no-underline ${
                  activeNav === "security"
                    ? "bg-[var(--wk-danger-bg)] text-[var(--wk-danger)]"
                    : "text-[var(--wk-ink-muted)] hover:text-[var(--wk-ink)]"
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                {t.navSecurity}
              </Link>
              <Link
                href={`/${lang}/lab/`}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium no-underline ${
                  activeNav === "lab"
                    ? "bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)]"
                    : "text-[var(--wk-ink-muted)] hover:text-[var(--wk-cobalt)]"
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                {labLabel}
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <div
              role="navigation"
              aria-label="Language"
              className="flex items-center rounded-md border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-0.5"
            >
              {LANGS.map((l) => (
                <Link
                  key={l}
                  href={langHref(l)}
                  hrefLang={LANG_META[l].hreflang}
                  className={`flex min-h-[32px] items-center rounded px-2 text-xs font-semibold no-underline ${
                    l === lang
                      ? "bg-[var(--wk-cobalt)] text-white"
                      : "text-[var(--wk-ink-muted)] hover:text-[var(--wk-ink)]"
                  }`}
                >
                  {LANG_META[l].shortLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <nav
          aria-label="Mobile Navigation"
          className="flex gap-1 overflow-x-auto border-t border-[var(--wk-border)] bg-[var(--wk-sidebar)] px-2 py-1 md:hidden"
        >
          <Link
            href={`/${lang}/`}
            className={`flex min-h-[40px] shrink-0 flex-1 items-center justify-center whitespace-nowrap rounded px-2 text-xs font-semibold no-underline ${
              activeNav === "home" || activeNav === "entry"
                ? "bg-white text-[var(--wk-cobalt)] border border-[var(--wk-border)]"
                : "text-[var(--wk-ink-muted)]"
            }`}
          >
            {t.navWiki}
          </Link>
          <Link
            href={`/${lang}/products/`}
            className={`flex min-h-[40px] shrink-0 flex-1 items-center justify-center whitespace-nowrap rounded px-2 text-xs font-semibold no-underline ${
              activeNav === "products"
                ? "bg-white text-[var(--wk-cobalt)] border border-[var(--wk-border)]"
                : "text-[var(--wk-ink-muted)]"
            }`}
          >
            {t.navProducts}
          </Link>
          <Link
            href={`/${lang}/glossary/`}
            className={`flex min-h-[40px] shrink-0 flex-1 items-center justify-center whitespace-nowrap rounded px-2 text-xs font-semibold no-underline ${
              activeNav === "glossary"
                ? "bg-white text-[var(--wk-cobalt)] border border-[var(--wk-border)]"
                : "text-[var(--wk-ink-muted)]"
            }`}
          >
            {t.navGlossary}
          </Link>
          <Link
            href={`/${lang}/security/`}
            className={`flex min-h-[40px] shrink-0 flex-1 items-center justify-center whitespace-nowrap rounded px-2 text-xs font-semibold no-underline ${
              activeNav === "security"
                ? "bg-white text-[var(--wk-danger)] border border-[var(--wk-border)]"
                : "text-[var(--wk-ink-muted)]"
            }`}
          >
            {t.navSecurity}
          </Link>
          <Link
            href={`/${lang}/lab/`}
            className={`flex min-h-[40px] shrink-0 flex-1 items-center justify-center whitespace-nowrap rounded px-2 text-xs font-semibold no-underline ${
              activeNav === "lab"
                ? "bg-white text-[var(--wk-cobalt)] border border-[var(--wk-border)]"
                : "text-[var(--wk-ink-muted)]"
            }`}
          >
            {labLabel}
          </Link>
        </nav>
      </header>

      {/* Main 2-Column Documentation Body */}
      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <aside className="hidden w-72 shrink-0 border-r border-[var(--wk-border)] bg-[var(--wk-sidebar)] px-4 py-6 lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] space-y-6 overflow-y-auto pr-1">
            {/* 10 Interactive Knowledge Products Quick Nav */}
            <div>
              <Link
                href={`/${lang}/products/`}
                className={`flex items-center justify-between rounded-md px-2 py-1 text-xs font-bold no-underline ${
                  activeNav === "products" && !activeSlug
                    ? "bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)]"
                    : "text-[var(--wk-ink)] hover:text-[var(--wk-cobalt)]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-[var(--wk-cobalt)]" aria-hidden="true" />
                  {t.navProducts}
                </span>
                <span className="font-mono-code text-[10px] text-[var(--wk-cobalt)]">10</span>
              </Link>
              <ul className="mt-1.5 space-y-0.5">
                {products.map((p) => {
                  const isCur = activeNav === "products" && activeSlug === p.slug;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={`/${lang}/products/${p.slug}/`}
                        className={`block rounded-md px-2 py-1 text-xs leading-snug no-underline transition-colors ${
                          isCur
                            ? "bg-[var(--wk-cobalt-bg)] font-semibold text-[var(--wk-cobalt)]"
                            : "text-[var(--wk-ink-muted)] hover:bg-white hover:text-[var(--wk-ink)]"
                        }`}
                      >
                        {p.locales[lang].shortTitle}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            {groups.map((grp) => {
              const items = entries.filter((e) => e.section === grp.key);
              return (
                <div key={grp.key}>
                  <div className="px-2 text-xs font-bold text-[var(--wk-ink)]">{grp.label}</div>
                  <ul className="mt-2 space-y-1">
                    {items.map((e) => {
                      const isCur = activeSlug === e.slug;
                      return (
                        <li key={e.slug}>
                          <Link
                            href={`/${lang}/wiki/${e.slug}/`}
                            className={`block rounded-md px-2 py-1.5 text-xs leading-snug no-underline transition-colors ${
                              isCur
                                ? "bg-[var(--wk-cobalt-bg)] font-semibold text-[var(--wk-cobalt)]"
                                : "text-[var(--wk-ink-muted)] hover:bg-white hover:text-[var(--wk-ink)]"
                            }`}
                          >
                            {e.locales[lang].title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}

            <div className="border-t border-[var(--wk-border)] pt-4 space-y-1.5 px-2 text-xs">
              <a
                href={`${AILGNS_ORIGIN}/?from=lgnswiki#/scan`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[var(--wk-cobalt)] no-underline hover:underline"
              >
                <span>ailgns.dev Explorer (#/scan)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`${PULSE_ORIGIN}/${lang}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-[var(--wk-ink-muted)] no-underline hover:text-[var(--wk-ink)]"
              >
                <span>AnubisPulse Live Data</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">{children}</main>
      </div>

      <footer className="border-t border-[var(--wk-border)] bg-[var(--wk-sidebar)]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-6 text-xs text-[var(--wk-ink-muted)] sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-2xl">{t.footerNote}</p>
          <div className="flex flex-wrap gap-3">
            <a href="/llms.txt" className="text-[var(--wk-cobalt)] no-underline hover:underline">
              llms.txt
            </a>
            <a href="/ai-index.json" className="text-[var(--wk-ink-muted)] no-underline hover:underline">
              ai-index.json
            </a>
            <a href="/aeo-answers.json" className="text-[var(--wk-ink-muted)] no-underline hover:underline">
              aeo-answers.json
            </a>
            <a href="/sitemap.xml" className="text-[var(--wk-ink-muted)] no-underline hover:underline">
              sitemap.xml
            </a>
            <a
              href={`${AILGNS_ORIGIN}/?from=lgnswiki`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--wk-ink-muted)] no-underline hover:underline"
            >
              ailgns.dev
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
