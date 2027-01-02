"use client";

import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { withLgnsWikiFrom } from "@/lib/i18n";
import type { WikiProduct } from "@/lib/products";
import {
  BinanceAcademyHub,
  CoindeskPolicy,
  MessariFramework,
} from "./AcademyAndResearchTools";
import {
  CryptopanicSignals,
  L2BeatStages,
  TheBlockMetrics,
} from "./MetricsAndSecurityTools";
import {
  AlchemyEvmRef,
  CookieAiAgents,
  RektPostmortems,
  RwaGuide,
} from "./RwaAiAndEvmTools";

const ZERO_WALLET_BADGE: Record<Lang, string> = {
  zh: "免连钱包 · 纯前端本地交互运行 · 零私钥接触",
  en: "Zero Wallet Required · Runs Locally in Browser · Non-Custodial",
  ko: "지갑 연결 불필요 · 브라우저 로컬 실행 · 비수탁 도구",
  hi: "वॉलेट की आवश्यकता नहीं · ब्राउज़र में स्थानीय निष्पादन · नॉन-कस्टोडियल",
};

const CTA_HEADING: Record<Lang, string> = {
  zh: "学完即用 · 直通 ailgns.dev 官方实战模块",
  en: "Put Knowledge into Action on ailgns.dev",
  ko: "학습 후 바로 실행 · ailgns.dev 공식 도구 이동",
  hi: "सीधे उपयोग करें · ailgns.dev आधिकारिक टूल खोलें",
};

export function ProductWorkbench({
  lang,
  product,
}: {
  lang: Lang;
  product: WikiProduct;
}) {
  const loc = product.locales[lang];
  const safeCta = withLgnsWikiFrom(product.cta_url);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--wk-border)] bg-[var(--wk-sidebar)] px-3.5 py-2 text-xs text-[var(--wk-ink-muted)]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--wk-ink)]">
          <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          {ZERO_WALLET_BADGE[lang]}
        </span>
        <span className="font-mono-code text-[11px] text-[var(--wk-ink-subtle)]">
          Ref: {product.benchmark} ({product.benchmark_domain})
        </span>
      </div>

      {product.slug === "binance-academy-hub" && <BinanceAcademyHub lang={lang} />}
      {product.slug === "messari-framework" && <MessariFramework lang={lang} />}
      {product.slug === "coindesk-policy" && <CoindeskPolicy lang={lang} />}
      {product.slug === "theblock-metrics" && <TheBlockMetrics lang={lang} />}
      {product.slug === "l2beat-stages" && <L2BeatStages lang={lang} />}
      {product.slug === "cryptopanic-signals" && <CryptopanicSignals lang={lang} />}
      {product.slug === "rwa-guide" && <RwaGuide lang={lang} />}
      {product.slug === "cookie-ai-agents" && <CookieAiAgents lang={lang} />}
      {product.slug === "rekt-postmortems" && <RektPostmortems lang={lang} />}
      {product.slug === "alchemy-evm-ref" && <AlchemyEvmRef lang={lang} />}

      {/* Strong Conversion CTA to ailgns.dev with ?from=lgnswiki */}
      <section className="rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="text-xs font-bold text-[var(--wk-cobalt)]">{CTA_HEADING[lang]}</div>
            <p className="mt-1 text-sm text-[var(--wk-ink)]">{loc.ctaNote}</p>
            <div className="font-mono-code mt-1 break-all text-[11px] text-[var(--wk-ink-muted)]">
              {safeCta}
            </div>
          </div>
          <a
            href={safeCta}
            target="_blank"
            rel="noopener noreferrer"
            className="wk-btn-primary shrink-0"
          >
            {loc.ctaLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
