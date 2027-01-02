import productsRaw from "../../data/products.json";
import type { Lang } from "./i18n";

export type ProductSlug =
  | "binance-academy-hub"
  | "messari-framework"
  | "coindesk-policy"
  | "theblock-metrics"
  | "l2beat-stages"
  | "cryptopanic-signals"
  | "rwa-guide"
  | "cookie-ai-agents"
  | "rekt-postmortems"
  | "alchemy-evm-ref";

export type ProductCategory =
  | "education"
  | "research"
  | "policy"
  | "metrics"
  | "security"
  | "signals"
  | "rwa"
  | "ai"
  | "developer";

export interface WikiProductLocale {
  title: string;
  shortTitle: string;
  tagline: string;
  aeoDirectAnswer: string;
  ctaLabel: string;
  ctaNote: string;
  faq: [string, string][];
}

export interface WikiProduct {
  slug: ProductSlug;
  category: ProductCategory;
  benchmark: string;
  benchmark_domain: string;
  icon: string;
  cta_url: string;
  keywords: string[];
  locales: Record<Lang, WikiProductLocale>;
}

const parsed = productsRaw as unknown as {
  updated: string;
  products: WikiProduct[];
};

export function getProductsUpdated(): string {
  return parsed.updated;
}

export function getProducts(): WikiProduct[] {
  return parsed.products;
}

export function getProductBySlug(slug: string): WikiProduct | undefined {
  return parsed.products.find((p) => p.slug === slug);
}

export const PRODUCT_CATEGORY_LABELS: Record<Lang, Record<ProductCategory, string>> = {
  zh: {
    education: "新手百科",
    research: "基本面研报",
    policy: "全球监管",
    metrics: "行业指标",
    security: "安全与防盗",
    signals: "快讯推演",
    rwa: "RWA 资产",
    ai: "AI Agent",
    developer: "EVM 开发速查",
  },
  en: {
    education: "Education",
    research: "Research",
    policy: "Regulation",
    metrics: "Metrics",
    security: "Security",
    signals: "Signals",
    rwa: "RWA",
    ai: "AI Agents",
    developer: "EVM Reference",
  },
  ko: {
    education: "입문 백과",
    research: "리서치",
    policy: "글로벌 규제",
    metrics: "산업 지표",
    security: "보안·방어",
    signals: "속보 시그널",
    rwa: "RWA 자산",
    ai: "AI 에이전트",
    developer: "EVM 레퍼런스",
  },
  hi: {
    education: "शिक्षा",
    research: "रिसर्च",
    policy: "नियमन",
    metrics: "मेट्रिक्स",
    security: "सुरक्षा",
    signals: "सिग्नल्स",
    rwa: "RWA एसेट्स",
    ai: "AI एजेंट्स",
    developer: "EVM संदर्भ",
  },
};
