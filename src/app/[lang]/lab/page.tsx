import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { getLabTools } from "@/lib/data";
import { LANGS, SITE_ORIGIN, type Lang } from "@/lib/i18n";
import { WikiShell } from "@/components/WikiShell";

const COPY: Record<Lang, { h1: string; sub: string; badge: string; openBtn: string }> = {
  zh: {
    h1: "AI × Web3 安全防骗与政策交互实验室",
    sub: "免连钱包、10 秒出分并可生成晒分卡片的实战防骗测试与加密税制模拟器——由 6 大模型联席选题并持续更新，绝不接触私钥。",
    badge: "零私钥 · 互动体检实验室",
    openBtn: "开始免费互动",
  },
  en: {
    h1: "AI × Web3 Security & Policy Interactive Lab",
    sub: "Zero-wallet interactive security immunity quizzes and global crypto policy simulators curated by our 6-model frontier council. 10-second results and shareable scorecards.",
    badge: "Zero-Custody · Interactive Lab",
    openBtn: "Launch Simulator",
  },
  ko: {
    h1: "AI × Web3 보안·정책 인터랙티브 랩",
    sub: "지갑 연결 없이 10초 만에 AI 피싱 면역력과 글로벌 세금 영향을 점검하고 카드를 공유하세요.",
    badge: "비수탁 · 인터랙티브 랩",
    openBtn: "테스트 시작",
  },
  hi: {
    h1: "AI × Web3 सुरक्षा और नीति इंटरैक्टिव लैब",
    sub: "बिना वॉलेट कनेक्ट किए 10 सेकंड में AI स्कैम इम्यूनिटी और ग्लोबल क्रिप्टो टैक्स प्रभाव जांचें।",
    badge: "नॉन-कस्टोडियल · सुरक्षा लैब",
    openBtn: "सिम्युलेटर खोलें",
  },
};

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
  const c = COPY[l];
  return {
    title: `${c.h1} — LGNSWiki`,
    description: c.sub,
    alternates: {
      canonical: `${SITE_ORIGIN}/${l}/lab/`,
      languages: {
        "x-default": `${SITE_ORIGIN}/en/lab/`,
        "zh-Hans": `${SITE_ORIGIN}/zh/lab/`,
        en: `${SITE_ORIGIN}/en/lab/`,
        ko: `${SITE_ORIGIN}/ko/lab/`,
        hi: `${SITE_ORIGIN}/hi/lab/`,
      },
    },
  };
}

export default async function WikiLabIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const c = COPY[l];
  const tools = getLabTools();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.h1,
    description: c.sub,
    url: `${SITE_ORIGIN}/${l}/lab/`,
    hasPart: tools.map((t) => ({
      "@type": "SoftwareApplication",
      name: t.locales[l].title,
      url: `${SITE_ORIGIN}/${l}/lab/${t.slug}/`,
      applicationCategory: "SecurityApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WikiShell lang={l} activeNav="lab">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] px-3 py-1 text-xs font-semibold text-[var(--wk-cobalt)]">
            <Sparkles className="h-3.5 w-3.5" />
            {c.badge}
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--wk-ink)]">
            {c.h1}
          </h1>
          <p data-speakable="true" className="mt-2.5 text-base text-[var(--wk-ink-muted)]">
            {c.sub}
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {tools.map((tool) => {
              const loc = tool.locales[l];
              return (
                <article
                  key={tool.slug}
                  className="flex flex-col justify-between rounded-xl border border-[var(--wk-border)] bg-white p-5 transition-colors hover:border-[var(--wk-cobalt)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded bg-[var(--wk-cobalt-bg)] px-2 py-0.5 font-semibold text-[var(--wk-cobalt)]">
                        <ShieldCheck className="h-3 w-3" />
                        {tool.council_sponsors.slice(0, 2).join(" + ")}
                      </span>
                      <span className="font-mono text-[var(--wk-ink-muted)]">{tool.date}</span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold text-[var(--wk-ink)]">
                      <Link
                        href={`/${l}/lab/${tool.slug}/`}
                        className="text-[var(--wk-ink)] no-underline hover:text-[var(--wk-cobalt)]"
                      >
                        {loc.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--wk-ink-muted)]">
                      {loc.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--wk-border)] pt-4">
                    <span className="font-mono text-[11px] text-[var(--wk-ink-muted)]">
                      Zero Wallet · Shareable Card
                    </span>
                    <Link href={`/${l}/lab/${tool.slug}/`} className="wk-btn-primary text-xs">
                      {c.openBtn}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </WikiShell>
    </>
  );
}
