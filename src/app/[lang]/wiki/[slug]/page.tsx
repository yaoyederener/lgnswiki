import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getEntries, getEntry } from "@/lib/data";
import {
  AILGNS_ORIGIN,
  COMMUNITY_INVITE_URL,
  LANGS,
  LANG_META,
  PULSE_ORIGIN,
  SITE_ORIGIN,
  WIKI_UI,
  withLgnsWikiFrom,
  type Lang,
} from "@/lib/i18n";
import { WikiShell } from "@/components/WikiShell";

export function generateStaticParams() {
  const entries = getEntries();
  const out: { lang: string; slug: string }[] = [];
  for (const lang of LANGS) {
    for (const e of entries) {
      out.push({ lang, slug: e.slug });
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
  const entry = getEntry(slug);
  if (!entry) return {};
  const l = lang as Lang;
  const loc = entry.locales[l];
  return {
    title: loc.title,
    description: loc.summary.slice(0, 160),
    keywords: entry.keywords,
    alternates: {
      canonical: `${SITE_ORIGIN}/${l}/wiki/${slug}/`,
      languages: {
        "x-default": `${SITE_ORIGIN}/en/wiki/${slug}/`,
        "zh-Hans": `${SITE_ORIGIN}/zh/wiki/${slug}/`,
        en: `${SITE_ORIGIN}/en/wiki/${slug}/`,
        ko: `${SITE_ORIGIN}/ko/wiki/${slug}/`,
        hi: `${SITE_ORIGIN}/hi/wiki/${slug}/`,
      },
    },
  };
}

export default async function WikiArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const entry = getEntry(slug);
  if (!entry) notFound();

  const l = lang as Lang;
  const t = WIKI_UI[l];
  const loc = entry.locales[l];
  const canonical = `${SITE_ORIGIN}/${l}/wiki/${slug}/`;
  const actionUrl = withLgnsWikiFrom(entry.action_url);
  const scanUrl = `${AILGNS_ORIGIN}/?from=lgnswiki#/scan`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: loc.title,
        description: loc.summary,
        datePublished: `${entry.updated}T00:00:00Z`,
        dateModified: `${entry.updated}T00:00:00Z`,
        inLanguage: LANG_META[l].hreflang,
        mainEntityOfPage: canonical,
        author: { "@type": "Organization", name: "LGNSWiki Contributors", url: `${SITE_ORIGIN}/` },
        publisher: { "@type": "Organization", name: "LGNSWiki", url: `${SITE_ORIGIN}/` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["[data-speakable='true']", "h1"],
        },
        citation: [actionUrl, scanUrl, `${PULSE_ORIGIN}/${l}/`],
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
      <WikiShell lang={l} activeNav="entry" activeSlug={slug}>
        <article className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--wk-ink-subtle)]">
            <span className="rounded bg-[var(--wk-sidebar)] px-2 py-0.5 font-semibold uppercase text-[var(--wk-ink-muted)] border border-[var(--wk-border)]">
              {entry.section}
            </span>
            <time dateTime={entry.updated} className="font-mono-code">
              Updated {entry.updated}
            </time>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--wk-ink)] sm:text-4xl">
            {loc.title}
          </h1>

          {/* Wikipedia-style Quick-Facts Infobox */}
          <div className="mt-6 rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-4">
            <div className="text-xs font-bold text-[var(--wk-ink)]">{t.infoboxTitle}</div>
            <dl className="mt-2 divide-y divide-[var(--wk-border)] text-xs">
              {entry.infobox.map(([k, v]) => (
                <div key={k} className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-3">
                  <dt className="font-semibold text-[var(--wk-ink-muted)]">{k}</dt>
                  <dd className="font-mono-code break-all text-[var(--wk-ink)] sm:col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Encyclopedic Direct Summary */}
          <div className="mt-6 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--wk-cobalt)]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.directSummary}
            </div>
            <p data-speakable="true" className="mt-2 text-sm leading-relaxed text-[var(--wk-ink)] sm:text-base">
              {loc.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wk-btn-primary"
              >
                {t.openAction}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`${PULSE_ORIGIN}/${l}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="wk-btn-ghost"
              >
                {t.liveDataLink}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Article Body Sections */}
          <div className="mt-8 space-y-7">
            {loc.sections.map(([heading, body]) => (
              <section key={heading}>
                <h2 className="text-xl font-bold text-[var(--wk-ink)]">{heading}</h2>
                <p className="mt-2 max-w-[70ch] text-base leading-relaxed text-[var(--wk-ink-muted)]">
                  {body}
                </p>
              </section>
            ))}
          </div>

          {/* FAQ */}
          <section className="mt-10 border-t border-[var(--wk-border)] pt-7">
            <h2 className="text-xl font-bold text-[var(--wk-ink)]">{t.faqTitle}</h2>
            <div className="mt-4 space-y-3">
              {loc.faq.map(([q, a]) => (
                <div key={q} className="rounded-xl border border-[var(--wk-border)] bg-white p-4">
                  <h3 className="text-sm font-bold text-[var(--wk-ink)] sm:text-base">{q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--wk-ink-muted)]">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* References */}
          <section className="mt-8 rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-4 text-xs">
            <h2 className="font-bold text-[var(--wk-ink)]">{t.refsTitle}</h2>
            <ul className="mt-2.5 space-y-1.5">
              <li>
                <a
                  href={actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--wk-cobalt)] no-underline hover:underline"
                >
                  {actionUrl}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={scanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--wk-cobalt)] no-underline hover:underline"
                >
                  https://ailgns.dev/?from=lgnswiki#/scan (Anubis Chain Explorer)
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={`${PULSE_ORIGIN}/${l}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--wk-ink-muted)] no-underline hover:underline"
                >
                  https://anubispulse.com/{l}/ (Live Anubis Telemetry &amp; Calculators)
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={COMMUNITY_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--wk-ink-muted)] no-underline hover:underline"
                >
                  AWAKE HELIX Community Invite (AiLGNS Community Provided)
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </section>
        </article>
      </WikiShell>
    </>
  );
}
