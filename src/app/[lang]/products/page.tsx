import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Code2,
  Compass,
  GraduationCap,
  Landmark,
  Layers,
  Radio,
  Scale,
  ShieldAlert,
} from "lucide-react";
import { WikiShell } from "@/components/WikiShell";
import {
  AILGNS_ORIGIN,
  LANGS,
  LANG_META,
  SITE_ORIGIN,
  WIKI_UI,
  type Lang,
} from "@/lib/i18n";
import {
  PRODUCT_CATEGORY_LABELS,
  getProducts,
  getProductsUpdated,
} from "@/lib/products";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const l = lang as Lang;
  const t = WIKI_UI[l];
  return {
    title: t.productsTitle,
    description: t.productsSubtitle.slice(0, 160),
    alternates: {
      canonical: `${SITE_ORIGIN}/${l}/products/`,
      languages: {
        "x-default": `${SITE_ORIGIN}/en/products/`,
        "zh-Hans": `${SITE_ORIGIN}/zh/products/`,
        en: `${SITE_ORIGIN}/en/products/`,
        ko: `${SITE_ORIGIN}/ko/products/`,
        hi: `${SITE_ORIGIN}/hi/products/`,
      },
    },
  };
}

function ProductIcon({ name }: { name: string }) {
  const cls = "h-4 w-4 text-[var(--wk-cobalt)]";
  switch (name) {
    case "graduation-cap":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "bar-chart-3":
      return <BarChart3 className={cls} aria-hidden="true" />;
    case "scale":
      return <Scale className={cls} aria-hidden="true" />;
    case "activity":
      return <Activity className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "radio":
      return <Radio className={cls} aria-hidden="true" />;
    case "landmark":
      return <Landmark className={cls} aria-hidden="true" />;
    case "bot":
      return <Bot className={cls} aria-hidden="true" />;
    case "shield-alert":
      return <ShieldAlert className="h-4 w-4 text-[var(--wk-danger)]" aria-hidden="true" />;
    case "code-2":
      return <Code2 className={cls} aria-hidden="true" />;
    default:
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export default async function ProductsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const t = WIKI_UI[l];
  const products = getProducts();
  const updated = getProductsUpdated();
  const canonical = `${SITE_ORIGIN}/${l}/products/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#collection`,
        name: t.productsTitle,
        description: t.productsSubtitle,
        url: canonical,
        inLanguage: LANG_META[l].hreflang,
        dateModified: `${updated}T00:00:00Z`,
        hasPart: products.map((p) => ({
          "@type": "WebApplication",
          name: p.locales[l].title,
          description: p.locales[l].tagline,
          url: `${SITE_ORIGIN}/${l}/products/${p.slug}/`,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any (Web Browser)",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "LGNSWiki",
            item: `${SITE_ORIGIN}/${l}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.navProducts,
            item: canonical,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WikiShell lang={l} activeNav="products">
        <div className="max-w-5xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[var(--wk-ink-subtle)]">
            <Link href={`/${l}/`} className="text-[var(--wk-ink-muted)] no-underline hover:text-[var(--wk-cobalt)]">
              {t.navWiki}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[var(--wk-ink)]">{t.navProducts}</span>
          </nav>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] px-3 py-1 text-xs font-semibold text-[var(--wk-cobalt)]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              {t.productsBadge}
            </span>
            <time dateTime={updated} className="font-mono-code text-xs text-[var(--wk-ink-subtle)]">
              Updated {updated}
            </time>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--wk-ink)] sm:text-4xl">
            {t.productsTitle}
          </h1>
          <p data-speakable="true" className="mt-3 max-w-3xl text-base text-[var(--wk-ink-muted)]">
            {t.productsSubtitle}
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {products.map((p, idx) => {
              const loc = p.locales[l];
              const catLabel = PRODUCT_CATEGORY_LABELS[l][p.category];
              return (
                <article
                  key={p.slug}
                  className="flex flex-col justify-between rounded-xl border border-[var(--wk-border)] bg-white p-5 transition-colors hover:border-[var(--wk-cobalt)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--wk-border)] bg-[var(--wk-sidebar)] px-2.5 py-0.5 font-semibold text-[var(--wk-ink)]">
                        <ProductIcon name={p.icon} />
                        <span>{catLabel}</span>
                      </span>
                      <span className="font-mono-code text-[11px] text-[var(--wk-ink-subtle)]">
                        #{String(idx + 1).padStart(2, "0")} · {p.benchmark}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-bold leading-snug text-[var(--wk-ink)]">
                      <Link
                        href={`/${l}/products/${p.slug}/`}
                        className="text-[var(--wk-ink)] no-underline hover:text-[var(--wk-cobalt)]"
                      >
                        {loc.title}
                      </Link>
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--wk-ink-muted)]">
                      {loc.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--wk-border)] pt-4">
                    <a
                      href={p.cta_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--wk-ink-muted)] no-underline hover:text-[var(--wk-cobalt)]"
                    >
                      <span>ailgns.dev</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Link href={`/${l}/products/${p.slug}/`} className="wk-btn-primary text-xs">
                      {t.productsOpenBtn}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <section className="mt-10 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-[var(--wk-ink)]">{t.refsTitle}</h2>
                <p className="mt-1 text-xs text-[var(--wk-ink-muted)]">
                  {l === "zh"
                    ? "全部 10 款百科研报工具均支持中/英/韩/印四语并免费免钱包使用，核心实战工具统一托管于 ailgns.dev。"
                    : l === "ko"
                      ? "10종 인터랙티브 백과 도구는 4개 언어로 무료 제공되며 실전 실행 도구는 ailgns.dev로 연결됩니다."
                      : l === "hi"
                        ? "सभी 10 इंटरैक्टिव ज्ञान टूल 4 भाषाओं में निःशुल्क हैं और सीधे ailgns.dev से जुड़े हैं।"
                        : "All 10 interactive reference products are free, zero-wallet, multilingual, and linked directly to execution modules on ailgns.dev."}
                </p>
              </div>
              <a
                href={`${AILGNS_ORIGIN}/?from=lgnswiki`}
                target="_blank"
                rel="noopener noreferrer"
                className="wk-btn-primary shrink-0"
              >
                {t.openAction}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </WikiShell>
    </>
  );
}
