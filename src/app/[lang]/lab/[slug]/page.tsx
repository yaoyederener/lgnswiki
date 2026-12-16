import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getLabToolBySlug, getLabTools } from "@/lib/data";
import { LANGS, LANG_META, SITE_ORIGIN, type Lang } from "@/lib/i18n";
import { WikiShell } from "@/components/WikiShell";
import { WikiLabWorkbench } from "@/components/WikiLabWorkbench";

export function generateStaticParams() {
  const tools = getLabTools();
  const out: { lang: string; slug: string }[] = [];
  for (const lang of LANGS) {
    for (const t of tools) out.push({ lang, slug: t.slug });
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
  const tool = getLabToolBySlug(slug);
  if (!tool) return {};
  const l = lang as Lang;
  const loc = tool.locales[l];
  return {
    title: `${loc.title} — LGNSWiki Lab`,
    description: loc.summary.slice(0, 160),
    keywords: tool.keywords,
    alternates: {
      canonical: `${SITE_ORIGIN}/${l}/lab/${slug}/`,
      languages: {
        "x-default": `${SITE_ORIGIN}/en/lab/${slug}/`,
        "zh-Hans": `${SITE_ORIGIN}/zh/lab/${slug}/`,
        en: `${SITE_ORIGIN}/en/lab/${slug}/`,
        ko: `${SITE_ORIGIN}/ko/lab/${slug}/`,
        hi: `${SITE_ORIGIN}/hi/lab/${slug}/`,
      },
    },
  };
}

export default async function WikiLabToolPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const tool = getLabToolBySlug(slug);
  if (!tool) notFound();

  const l = lang as Lang;
  const loc = tool.locales[l];
  const canonical = `${SITE_ORIGIN}/${l}/lab/${slug}/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: loc.title,
        description: loc.summary,
        url: canonical,
        inLanguage: LANG_META[l].hreflang,
        applicationCategory: "SecurityApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: "LGNSWiki", url: `${SITE_ORIGIN}/` },
      },
      {
        "@type": "FAQPage",
        mainEntity: loc.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WikiShell lang={l} activeNav="lab" activeSlug={slug}>
        <div className="max-w-4xl">
          <Link
            href={`/${l}/lab/`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wk-ink-muted)] no-underline hover:text-[var(--wk-cobalt)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {l === "zh" ? "返回安全与政策交互实验室" : "Back to Security & Policy Lab"}
          </Link>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--wk-ink)]">
            {loc.title}
          </h1>
          <section
            data-speakable="true"
            className="mt-3 rounded-xl border border-[var(--wk-border)] bg-white p-4 text-sm leading-relaxed text-[var(--wk-ink-muted)]"
          >
            {loc.summary}
          </section>

          <div className="mt-6">
            <WikiLabWorkbench lang={l} tool={tool} />
          </div>

          <section className="mt-9">
            <h2 className="text-lg font-bold text-[var(--wk-ink)]">
              {l === "zh" ? "规则说明与常见问题" : "Reference Notes & FAQ"}
            </h2>
            <div className="mt-3 space-y-3">
              {loc.faq.map(([q, a]) => (
                <details
                  key={q}
                  open
                  className="rounded-xl border border-[var(--wk-border)] bg-white p-4"
                >
                  <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--wk-ink)]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--wk-cobalt)]" />
                    <span>{q}</span>
                  </summary>
                  <p className="mt-2 pl-6 text-sm leading-relaxed text-[var(--wk-ink-muted)]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </WikiShell>
    </>
  );
}
