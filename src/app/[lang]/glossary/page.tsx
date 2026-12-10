import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGlossary } from "@/lib/data";
import { LANGS, LANG_META, SITE_ORIGIN, WIKI_UI, type Lang } from "@/lib/i18n";
import { WikiShell } from "@/components/WikiShell";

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
    title: t.glossaryTitle,
    description: t.glossarySub,
    alternates: {
      canonical: `${SITE_ORIGIN}/${l}/glossary/`,
      languages: {
        "x-default": `${SITE_ORIGIN}/en/glossary/`,
        "zh-Hans": `${SITE_ORIGIN}/zh/glossary/`,
        en: `${SITE_ORIGIN}/en/glossary/`,
        ko: `${SITE_ORIGIN}/ko/glossary/`,
        hi: `${SITE_ORIGIN}/hi/glossary/`,
      },
    },
  };
}

export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const t = WIKI_UI[l];
  const terms = getGlossary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${SITE_ORIGIN}/${l}/glossary/#termset`,
    name: `LGNSWiki — ${t.glossaryTitle}`,
    description: t.glossarySub,
    inLanguage: LANG_META[l].hreflang,
    hasDefinedTerm: terms.map((item) => ({
      "@type": "DefinedTerm",
      termCode: item.id,
      name: item.term,
      description: item[l],
      url: `${SITE_ORIGIN}/${l}/glossary/#${item.id}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WikiShell lang={l} activeNav="glossary">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--wk-ink)]">
            {t.glossaryTitle}
          </h1>
          <p className="mt-2 text-base text-[var(--wk-ink-muted)]">{t.glossarySub}</p>

          <dl className="mt-8 divide-y divide-[var(--wk-border)] rounded-xl border border-[var(--wk-border)] bg-white">
            {terms.map((item) => (
              <div key={item.id} id={item.id} className="scroll-mt-24 p-5">
                <dt className="font-mono-code text-base font-bold text-[var(--wk-cobalt)]">
                  {item.term}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[var(--wk-ink-muted)]">
                  {item[l]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </WikiShell>
    </>
  );
}
