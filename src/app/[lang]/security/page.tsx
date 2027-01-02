import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, ShieldAlert, ShieldCheck } from "lucide-react";
import { getThreats } from "@/lib/data";
import { AILGNS_ORIGIN, LANGS, PULSE_ORIGIN, SITE_ORIGIN, WIKI_UI, type Lang } from "@/lib/i18n";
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
    title: t.securityTitle,
    description: t.securitySub,
    alternates: {
      canonical: `${SITE_ORIGIN}/${l}/security/`,
      languages: {
        "x-default": `${SITE_ORIGIN}/en/security/`,
        "zh-Hans": `${SITE_ORIGIN}/zh/security/`,
        en: `${SITE_ORIGIN}/en/security/`,
        ko: `${SITE_ORIGIN}/ko/security/`,
        hi: `${SITE_ORIGIN}/hi/security/`,
      },
    },
  };
}

export default async function SecurityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const t = WIKI_UI[l];
  const threats = getThreats();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: threats.map((th) => ({
      "@type": "Question",
      name: th[l][0],
      acceptedAnswer: { "@type": "Answer", text: `${th[l][1]} ${th[l][2]}` },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WikiShell lang={l} activeNav="security">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--wk-ink)]">
            {t.securityTitle}
          </h1>
          <p data-speakable="true" className="mt-2 text-base text-[var(--wk-ink-muted)]">
            {t.securitySub}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`${AILGNS_ORIGIN}/?from=lgnswiki#/scan`}
              target="_blank"
              rel="noopener noreferrer"
              className="wk-btn-primary"
            >
              Read-Only Explorer (ailgns.dev/#/scan)
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`${PULSE_ORIGIN}/${l}/tools/`}
              target="_blank"
              rel="noopener noreferrer"
              className="wk-btn-ghost"
            >
              Contract &amp; Domain Verifier (AnubisPulse)
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 space-y-4">
            {threats.map((th) => {
              const [title, vector, defense] = th[l];
              const isCrit = th.severity === "critical";
              return (
                <section
                  key={th.id}
                  id={th.id}
                  className={`rounded-xl border p-5 ${
                    isCrit
                      ? "border-[var(--wk-danger-border)] bg-[var(--wk-danger-bg)]/40"
                      : "border-[var(--wk-border)] bg-white"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="flex items-center gap-2 text-base font-bold text-[var(--wk-ink)]">
                      <ShieldAlert
                        className={`h-4 w-4 shrink-0 ${
                          isCrit ? "text-[var(--wk-danger)]" : "text-amber-600"
                        }`}
                        aria-hidden="true"
                      />
                      {title}
                    </h2>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-bold uppercase ${
                        isCrit
                          ? "bg-red-100 text-[var(--wk-danger)]"
                          : "bg-slate-100 text-[var(--wk-ink-muted)]"
                      }`}
                    >
                      {th.severity}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2 text-sm">
                    <p className="text-[var(--wk-ink-muted)]">
                      <strong className="text-[var(--wk-ink)]">{t.warningLabel}: </strong>
                      {vector}
                    </p>
                    <p className="flex items-start gap-1.5 text-[var(--wk-ink)]">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wk-cobalt)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>{t.defenseLabel}: </strong>
                        {defense}
                      </span>
                    </p>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </WikiShell>
    </>
  );
}
