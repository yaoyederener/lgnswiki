import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { WikiShell } from "@/components/WikiShell";
import { ProductWorkbench } from "@/components/products/ProductWorkbench";
import {
  LANGS,
  LANG_META,
  SITE_ORIGIN,
  WIKI_UI,
  withLgnsWikiFrom,
  type Lang,
} from "@/lib/i18n";
import {
  PRODUCT_CATEGORY_LABELS,
  getProductBySlug,
  getProducts,
  getProductsUpdated,
} from "@/lib/products";

export function generateStaticParams() {
  const products = getProducts();
  const out: { lang: string; slug: string }[] = [];
  for (const lang of LANGS) {
    for (const p of products) {
      out.push({ lang, slug: p.slug });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const product = getProductBySlug(slug);
  if (!product) return {};
  const l = lang as Lang;
  const loc = product.locales[l];
  return {
    title: loc.title,
    description: loc.aeoDirectAnswer.slice(0, 160),
    keywords: product.keywords,
    alternates: {
      canonical: `${SITE_ORIGIN}/${l}/products/${slug}/`,
      languages: {
        "x-default": `${SITE_ORIGIN}/en/products/${slug}/`,
        "zh-Hans": `${SITE_ORIGIN}/zh/products/${slug}/`,
        en: `${SITE_ORIGIN}/en/products/${slug}/`,
        ko: `${SITE_ORIGIN}/ko/products/${slug}/`,
        hi: `${SITE_ORIGIN}/hi/products/${slug}/`,
      },
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const l = lang as Lang;
  const t = WIKI_UI[l];
  const loc = product.locales[l];
  const updated = getProductsUpdated();
  const canonical = `${SITE_ORIGIN}/${l}/products/${slug}/`;
  const ctaUrl = withLgnsWikiFrom(product.cta_url);
  const allProducts = getProducts();
  const related = allProducts.filter((p) => p.slug !== slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${canonical}#webapp`,
        name: loc.title,
        description: loc.aeoDirectAnswer,
        url: canonical,
        inLanguage: LANG_META[l].hreflang,
        datePublished: `${updated}T00:00:00Z`,
        dateModified: `${updated}T00:00:00Z`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any (Web Browser)",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: {
          "@type": "Organization",
          name: "LGNSWiki",
          url: `${SITE_ORIGIN}/`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["[data-speakable='true']", "h1"],
        },
        sameAs: ctaUrl,
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: loc.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: {
            "@type": "Answer",
            text: a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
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
            item: `${SITE_ORIGIN}/${l}/products/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: loc.shortTitle,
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
      <WikiShell lang={l} activeNav="products" activeSlug={slug}>
        <article className="max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--wk-ink-subtle)]">
            <Link href={`/${l}/`} className="text-[var(--wk-ink-muted)] no-underline hover:text-[var(--wk-cobalt)]">
              {t.navWiki}
            </Link>
            <span>/</span>
            <Link href={`/${l}/products/`} className="text-[var(--wk-ink-muted)] no-underline hover:text-[var(--wk-cobalt)]">
              {t.navProducts}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[var(--wk-ink)]">{loc.shortTitle}</span>
          </nav>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <Link
              href={`/${l}/products/`}
              className="inline-flex items-center gap-1 font-semibold text-[var(--wk-cobalt)] no-underline hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {t.productsBackBtn}
            </Link>
            <span className="text-[var(--wk-border-strong)]">|</span>
            <span className="rounded border border-[var(--wk-border)] bg-[var(--wk-sidebar)] px-2 py-0.5 font-semibold text-[var(--wk-ink-muted)]">
              {PRODUCT_CATEGORY_LABELS[l][product.category]}
            </span>
            <span className="font-mono-code text-[var(--wk-ink-subtle)]">
              {t.productsBenchLabel}: {product.benchmark}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--wk-ink)] sm:text-3xl">
            {loc.title}
          </h1>
          <p className="mt-2 text-sm text-[var(--wk-ink-muted)] sm:text-base">{loc.tagline}</p>

          {/* AEO Position-Zero Direct Answer Card */}
          <section className="mt-5 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--wk-cobalt)]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.productsAeoLabel}</span>
            </div>
            <p data-speakable="true" className="mt-2 text-sm leading-relaxed text-[var(--wk-ink)]">
              {loc.aeoDirectAnswer}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wk-btn-primary text-xs"
              >
                {loc.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link href={`/${l}/products/`} className="wk-btn-ghost text-xs">
                {t.productsAllBtn}
              </Link>
            </div>
          </section>

          {/* Interactive Knowledge Product Workbench */}
          <div className="mt-7">
            <ProductWorkbench lang={l} product={product} />
          </div>

          {/* Verified FAQ */}
          <section className="mt-10 border-t border-[var(--wk-border)] pt-7">
            <h2 className="text-xl font-bold text-[var(--wk-ink)]">{t.faqTitle}</h2>
            <div className="mt-4 space-y-3">
              {loc.faq.map(([q, a]) => (
                <div
                  key={q}
                  className="rounded-xl border border-[var(--wk-border)] bg-white p-4"
                >
                  <h3 className="text-sm font-bold text-[var(--wk-ink)] sm:text-base">{q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--wk-ink-muted)]">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Products */}
          <section className="mt-10 border-t border-[var(--wk-border)] pt-7">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[var(--wk-ink)]">{t.productsRelatedTitle}</h2>
              <Link
                href={`/${l}/products/`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--wk-cobalt)] no-underline hover:underline"
              >
                {t.productsAllBtn}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {related.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/${l}/products/${rp.slug}/`}
                  className="group rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-4 no-underline transition-colors hover:border-[var(--wk-cobalt)] hover:bg-white"
                >
                  <div className="font-mono-code text-[11px] text-[var(--wk-ink-subtle)]">
                    {rp.benchmark}
                  </div>
                  <div className="mt-1 text-sm font-bold text-[var(--wk-ink)] group-hover:text-[var(--wk-cobalt)]">
                    {rp.locales[l].shortTitle}
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs text-[var(--wk-ink-muted)]">
                    {rp.locales[l].tagline}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </WikiShell>
    </>
  );
}
