"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Landmark,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";

type L4 = Record<Lang, string>;
function pick(map: L4, lang: Lang): string {
  return map[lang] || map.en;
}

/* ============================================================================
 * PRODUCT 7: RWA.xyz Benchmark — Treasuries / Gold / 24x7 On-Chain US Stocks
 * ============================================================================ */

interface RwaPillar {
  id: "tbill" | "gold" | "stocks";
  name: L4;
  examples: string;
  refYield: L4;
  hours: L4;
  settlement: L4;
  custodyNote: L4;
  bestFor: L4;
}

const RWA_PILLARS: RwaPillar[] = [
  {
    id: "tbill",
    name: {
      zh: "链上美债代币 (Tokenized US T-Bills)",
      en: "Tokenized US Treasuries (T-Bills)",
      ko: "토큰화 미국 단기국채 (T-Bills)",
      hi: "टोकनाइज़्ड अमेरिकी ट्रेज़री बॉन्ड (T-Bills)",
    },
    examples: "BUIDL · USDY · OUSG · TBILL",
    refYield: {
      zh: "约 3.8% – 4.8% 年化（随美联储基准利率浮动）",
      en: "~3.8% – 4.8% APY (tracks short-term US Treasury rates)",
      ko: "연 3.8% ~ 4.8% (미 단기국채 금리 연동)",
      hi: "~3.8% – 4.8% वार्षिक यील्ड (अमेरिकी T-Bill दर के अनुसार)",
    },
    hours: {
      zh: "二级 DEX 24×7 流转；一级申赎通常按美国银行工作日 T+0/T+1",
      en: "24×7 secondary transfers; primary mint/redeem on US banking days (T+0/T+1)",
      ko: "2차 시장 24×7 유통, 1차 발행·환매는 미국 영업일 기준 T+0/T+1",
      hi: "सेकेंडरी ट्रांसफर 24×7; प्राइमरी मिंट/रिडेम्प्शन अमेरिकी बैंक दिनों पर",
    },
    settlement: {
      zh: "稳定币 USDC/DAI 秒级链上交割",
      en: "Instant on-chain stablecoin settlement",
      ko: "스테이블코인 기반 초고속 온체인 결제",
      hi: "स्टेबलकॉइन के साथ त्वरित ऑन-चेन सेटलमेंट",
    },
    custodyNote: {
      zh: "核查持牌破产隔离 SPV、定期审计储备证明及白名单 KYC 限制。",
      en: "Verify bankruptcy-remote SPV structure, periodic reserve attestations, and KYC transfer rules.",
      ko: "파산 격리 SPV 구조, 정기 감사 증명 및 화이트리스트 제한 여부를 확인하세요.",
      hi: "बैंकरप्सी-रिमोट SPV संरचना, नियमित ऑडिट और KYC नियम सत्यापित करें।",
    },
    bestFor: {
      zh: "闲置稳定币低波动吃息与链上国库现金管理。",
      en: "Low-volatility yield on idle stablecoins and DAO treasury cash management.",
      ko: "유휴 스테이블코인 이자 수익 및 국고 현금 관리.",
      hi: "निष्क्रिय स्टेबलकॉइन पर स्थिर यील्ड और ट्रेज़री प्रबंधन।",
    },
  },
  {
    id: "gold",
    name: {
      zh: "黄金代币 (Tokenized Vaulted Gold)",
      en: "Tokenized Vaulted Gold",
      ko: "실물 연동 금 토큰 (Tokenized Gold)",
      hi: "टोकनाइज़्ड गोल्ड (Vaulted Gold)",
    },
    examples: "PAXG · XAUT",
    refYield: {
      zh: "0% 票息（纯追踪伦敦现货金价 XAU/USD，抗法币贬值）",
      en: "0% coupon (1:1 fine troy oz spot gold price tracking, inflation hedge)",
      ko: "이자 0% (런던 현물 금 1:1 추종, 인플레이션 헤지)",
      hi: "0% ब्याज (1:1 स्पॉट गोल्ड ट्रैकिंग, मुद्रास्फीति बचाव)",
    },
    hours: {
      zh: "全天候 24×7 链上交易（周末金市休市期间价差略放大）",
      en: "24×7 on-chain trading (spreads widen slightly during weekend bullion closure)",
      ko: "연중무휴 24×7 온체인 거래 (주말에는 스프레드 소폭 확대)",
      hi: "24×7 ऑन-चेन ट्रेडिंग (सप्ताहांत में स्प्रेड थोड़ा बढ़ सकता है)",
    },
    settlement: {
      zh: "ERC-20 碎片化低至 0.001 盎司，随时可换稳定币",
      en: "Fractional down to 0.001 oz; instant swap to/from stablecoins",
      ko: "소수점 분할 보유 및 스테이블코인 즉시 스왑 가능",
      hi: "0.001 औंस तक फ्रैक्शनल स्वामित्व और तुरंत स्टेबलकॉइन स्वैप",
    },
    custodyNote: {
      zh: "重点核对伦敦/瑞士金库序列号审计与发行商托管费/转账费。",
      en: "Check London/Swiss vault serial-bar audits and issuer custody or transfer fees.",
      ko: "런던·스위스 금고 실물 감사 보고서 및 전송 수수료를 확인하세요.",
      hi: "लंदन/स्विस वॉल्ट ऑडिट और ट्रांसफर शुल्क की जांच करें।",
    },
    bestFor: {
      zh: "地缘冲突与高通胀周期下的链上避险压舱石。",
      en: "On-chain defensive allocation during macro uncertainty or fiat debasement.",
      ko: "거시 불확실성·인플레이션 국면의 온체인 안전자산 분산.",
      hi: "आर्थिक अनिश्चितता और महंगाई के दौर में सुरक्षित ऑन-चेन बचाव।",
    },
  },
  {
    id: "stocks",
    name: {
      zh: "24×7 链上美股代币 (On-Chain US Stocks)",
      en: "24×7 Tokenized US Stocks",
      ko: "24×7 온체인 미국주식 토큰",
      hi: "24×7 टोकनाइज़्ड अमेरिकी स्टॉक्स",
    },
    examples: "NVDA · AAPL · TSLA · SPY (via ailgns.dev/#/stocks)",
    refYield: {
      zh: "追踪标的美股价格涨跌与分红映射（高成长、高弹性）",
      en: "Tracks underlying US equity price & dividend adjustments (growth + volatility)",
      ko: "미국 대표 주식 시세 연동 (성장성·변동성 자산)",
      hi: "शीर्ष अमेरिकी शेयरों के मूल्य को ट्रैक करता है (उच्च विकास व उतार-चढ़ाव)",
    },
    hours: {
      zh: "打破美股开盘限制与周末休市，全天候 24×7 链上实时定价与六链闪兑",
      en: "24×7 continuous on-chain access beyond NYSE/NASDAQ hours + 6-chain instant swap",
      ko: "미국 증시 휴장·주말 제약 없이 24×7 실시간 스왑 및 6체인 라우팅 지원",
      hi: "NYSE/NASDAQ समय सीमा से परे 24×7 ट्रेडिंग और 6-चेन इंस्टेंट स्वैप",
    },
    settlement: {
      zh: "无需海外券商电汇与 T+1 资金冻结，钱包直连秒级兑换",
      en: "Self-custodial wallet settlement with zero wire delays or T+1 brokerage lockups",
      ko: "해외 증권사 송금·T+1 대기 없이 비수탁 지갑으로 즉시 체결",
      hi: "ब्रोकर वायर देरी या T+1 लॉकअप के बिना वॉलेट से तुरंत सेटलमेंट",
    },
    custodyNote: {
      zh: "需留意美股盘后财报突发消息引起的周末盘口滑点，建议搭配限额与实时图表核对。",
      en: "Watch weekend spread widening around after-hours earnings; verify live quote charts before swapping.",
      ko: "실적 발표·주말 호가 스프레드 확대를 주의하며 실시간 차트와 슬리피지를 확인하세요.",
      hi: "अर्निंग्स के समय सप्ताहांत स्प्रेड पर ध्यान दें और स्वैप से पहले लाइव चार्ट जांचें।",
    },
    bestFor: {
      zh: "加密投资者用稳定币一键配置全球核心科技股，搭配六链闪兑无缝轮动。",
      en: "Crypto-native users rotating stablecoins directly into leading US equities across 6 chains.",
      ko: "스테이블코인으로 글로벌 핵심 미국주식과 크립토 간 즉시 리밸런싱.",
      hi: "स्टेबलकॉइन से सीधे शीर्ष अमेरिकी शेयरों में 6-चेन के जरिए तुरंत निवेश।",
    },
  },
];

export function RwaGuide({ lang }: { lang: Lang }) {
  const [capital, setCapital] = useState(10000);
  const [tbillPct, setTbillPct] = useState(40);
  const [goldPct, setGoldPct] = useState(20);
  const stocksPct = Math.max(0, 100 - tbillPct - goldPct);

  const tbillUsd = (capital * tbillPct) / 100;
  const goldUsd = (capital * goldPct) / 100;
  const stocksUsd = (capital * stocksPct) / 100;
  const estAnnualTbillIncome = tbillUsd * 0.043; // 4.3% benchmark illustrative T-Bill rate

  return (
    <div className="space-y-6">
      {/* 3-Pillar Side-by-Side Comparison */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
          <Landmark className="h-5 w-5 text-[var(--wk-cobalt)]" />
          {pick(
            {
              zh: "三大主流 RWA（美债 / 黄金 / 24×7 链上美股）机制深度对比",
              en: "3-Pillar RWA Mechanism Comparison: T-Bills vs. Gold vs. 24×7 US Stocks",
              ko: "3대 핵심 RWA(미국채·금·24×7 온체인 미국주식) 메커니즘 비교",
              hi: "तीन प्रमुख RWA की तुलना: US ट्रेज़री बनाम गोल्ड बनाम 24×7 US स्टॉक्स",
            },
            lang
          )}
        </h2>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {RWA_PILLARS.map((item) => {
            const isStocks = item.id === "stocks";
            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-xl border p-4 ${
                  isStocks
                    ? "border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)]/40"
                    : "border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50"
                }`}
              >
                <div>
                  <h3 className="text-sm font-bold text-[var(--wk-ink)]">{pick(item.name, lang)}</h3>
                  <div className="font-mono-code mt-1 text-[11px] font-semibold text-[var(--wk-cobalt)]">
                    {item.examples}
                  </div>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    <div>
                      <dt className="font-bold text-[var(--wk-ink)]">
                        {pick({ zh: "收益特征", en: "Return / Yield", ko: "수익 구조", hi: "यील्ड / रिटर्न" }, lang)}
                      </dt>
                      <dd className="mt-0.5 text-[var(--wk-ink-muted)]">{pick(item.refYield, lang)}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[var(--wk-ink)]">
                        {pick({ zh: "交易时段", en: "Trading Hours", ko: "거래 시간", hi: "ट्रेडिंग समय" }, lang)}
                      </dt>
                      <dd className="mt-0.5 text-[var(--wk-ink-muted)]">{pick(item.hours, lang)}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[var(--wk-ink)]">
                        {pick({ zh: "结算机制", en: "Settlement", ko: "결제 방식", hi: "सेटलमेंट" }, lang)}
                      </dt>
                      <dd className="mt-0.5 text-[var(--wk-ink-muted)]">{pick(item.settlement, lang)}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[var(--wk-ink)]">
                        {pick({ zh: "风控核验", en: "Custody & Risk", ko: "수탁·리스크", hi: "कस्टडी व जोखिम" }, lang)}
                      </dt>
                      <dd className="mt-0.5 text-[var(--wk-ink-muted)]">{pick(item.custodyNote, lang)}</dd>
                    </div>
                  </dl>
                </div>

                {isStocks && (
                  <a
                    href="https://ailgns.dev/?from=lgnswiki#/stocks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wk-btn-primary mt-4 w-full text-xs"
                  >
                    {pick(
                      {
                        zh: "体验六链闪兑与 24×7 链上美股",
                        en: "Try 6-Chain Swap & On-Chain Stocks",
                        ko: "6체인 스왑·온체인 미국주식 체험",
                        hi: "6-चेन स्वैप व US स्टॉक्स आज़माएं",
                      },
                      lang
                    )}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive RWA Allocation & Yield Calculator */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <h2 className="text-base font-bold text-[var(--wk-ink)]">
          {pick(
            {
              zh: "RWA 组合配置与美债固收测算台（教学模型，非投资建议）",
              en: "Interactive RWA Allocation & T-Bill Yield Desk (Educational)",
              ko: "RWA 포트폴리오 배분 및 미국채 이자 시뮬레이터 (교육용)",
              hi: "इंटरैक्टिव RWA आवंटन और T-Bill यील्ड डेस्क (शैक्षिक)",
            },
            lang
          )}
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <div>
              <label className="block text-xs font-bold text-[var(--wk-ink-muted)]">
                {pick({ zh: "模拟配置本金 (USD)", en: "Simulated Capital (USD)", ko: "시뮬레이션 원금 (USD)", hi: "सिम्युलेटेड पूंजी (USD)" }, lang)}
              </label>
              <input
                type="number"
                min={100}
                step={500}
                value={capital}
                onChange={(e) => setCapital(Math.max(100, Number(e.target.value) || 100))}
                className="font-mono-code mt-1 min-h-[40px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-3 text-sm"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>{pick({ zh: "链上美债 (4.3% 参考年化)", en: "US T-Bills (4.3% ref APY)", ko: "토큰화 미국채 (4.3%)", hi: "US T-Bills (4.3%)" }, lang)}</span>
                <span className="font-mono-code text-[var(--wk-cobalt)]">{tbillPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={tbillPct}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setTbillPct(v);
                  if (v + goldPct > 100) setGoldPct(100 - v);
                }}
                className="mt-1 w-full accent-[var(--wk-cobalt)]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>{pick({ zh: "黄金代币 (避险零息)", en: "Tokenized Gold (0% hedge)", ko: "금 토큰 (헤지)", hi: "गोल्ड टोकन (हेज)" }, lang)}</span>
                <span className="font-mono-code text-amber-700">{goldPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100 - tbillPct}
                value={goldPct}
                onChange={(e) => setGoldPct(Number(e.target.value))}
                className="mt-1 w-full accent-amber-600"
              />
            </div>

            <div className="rounded-lg border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] px-3 py-2 text-xs">
              <div className="flex justify-between font-bold text-[var(--wk-cobalt)]">
                <span>{pick({ zh: "24×7 链上美股余额权重", en: "24×7 On-Chain US Stocks Weight", ko: "24×7 온체인 미국주식 비중", hi: "24×7 ऑन-चेन US स्टॉक्स हिस्सा" }, lang)}</span>
                <span className="font-mono-code">{stocksPct}%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-4 md:col-span-6">
            <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3">
              <div className="text-[11px] text-[var(--wk-ink-muted)]">T-Bills</div>
              <div className="font-mono-code mt-1 text-lg font-bold text-[var(--wk-ink)]">
                ${tbillUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
              <div className="font-mono-code text-[11px] text-emerald-700">
                +${estAnnualTbillIncome.toFixed(0)} / yr
              </div>
            </div>
            <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3">
              <div className="text-[11px] text-[var(--wk-ink-muted)]">Gold (XAU)</div>
              <div className="font-mono-code mt-1 text-lg font-bold text-[var(--wk-ink)]">
                ${goldUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
              <div className="text-[11px] text-[var(--wk-ink-subtle)]">24×7 hedge</div>
            </div>
            <div className="col-span-2 rounded-lg border border-[var(--wk-cobalt-border)] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--wk-cobalt)]">
                  24×7 On-Chain US Stocks
                </span>
                <span className="font-mono-code text-lg font-extrabold text-[var(--wk-ink)]">
                  ${stocksUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[var(--wk-ink-muted)]">
                {pick(
                  {
                    zh: "全天候链上流动性比例：100%（无需等待美东开盘与 T+1 券商清算）。",
                    en: "On-chain 24×7 liquidity accessibility: 100% (no NYSE market-hour or T+1 settlement wait).",
                    ko: "24×7 온체인 유동성 접근성 100% (미국 증시 개장 대기 및 T+1 결제 지연 없음).",
                    hi: "24×7 ऑन-चेन लिक्विडिटी पहुंच: 100% (बाज़ार खुलने या T+1 की प्रतीक्षा नहीं)।",
                  },
                  lang
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * PRODUCT 8: Cookie.fun / Virtuals Benchmark — AI Agents & Mindshare Library
 * ============================================================================ */

type AgentCat = "trading" | "research" | "security";

interface AgentArchetype {
  id: string;
  cat: AgentCat;
  name: L4;
  custodyRisk: "high" | "low" | "zero";
  mindshareDriver: L4;
  workflow: L4;
  guardrail: L4;
}

const AGENT_ARCHETYPES: AgentArchetype[] = [
  {
    id: "dex-router-bot",
    cat: "trading",
    name: { zh: "自动跨链路由与 DCA 定投代理", en: "Autonomous DCA & Cross-Chain Routing Agent", ko: "자동 DCA·크로스체인 라우팅 에이전트", hi: "ऑटोनॉमस DCA और क्रॉस-चेन रूटिंग एजेंट" },
    custodyRisk: "high",
    mindshareDriver: { zh: "真实链上成交笔数与路由省气实绩", en: "Verified on-chain fill count & gas savings", ko: "실제 온체인 체결 건수 및 가스 절감 실적", hi: "सत्यापित ऑन-चेन स्वैप और गैस बचत" },
    workflow: { zh: "按预设周期与滑点上限自动拆分买入主流币或稳定币理财。", en: "Executes periodic spot buys under strict slippage and spend ceilings.", ko: "지정된 주기와 슬리피지 상한 내에서 분할 매수를 자동 실행.", hi: "नियमित अंतराल पर कम स्लिपेज सीमा के भीतर ऑटोमेटेड खरीदारी।" },
    guardrail: { zh: "强制使用独立小额热钱包 + 目标合约白名单 + 单日额度封顶。", en: "Mandatory isolated hot wallet + whitelisted routers + daily spend cap.", ko: "소액 전용 핫월렛 + 화이트리스트 라우터 + 일일 한도 필수.", hi: "अलग कम-राशि हॉट वॉलेट + व्हाइटलिस्ट राउटर + दैनिक सीमा अनिवार्य।" },
  },
  {
    id: "lp-rebalancer",
    cat: "trading",
    name: { zh: "集中流动性（CLMM）区间再平衡代理", en: "CLMM Range Rebalancing Agent", ko: "집중 유동성(CLMM) 구간 리밸런싱 에이전트", hi: "CLMM रेंज रीबैलेंसिंग एजेंट" },
    custodyRisk: "high",
    mindshareDriver: { zh: "池子净手续费年化 vs 无常损失对比", en: "Net fee APR vs. impermanent loss performance", ko: "수수료 APR 대비 비영구적 손실 방어율", hi: "नेट शुल्क APR बनाम इम्परमानेंट लॉस प्रदर्शन" },
    workflow: { zh: "监控价格偏离流动性区间时自动撤池、换仓并重新挂区间。", en: "Detects out-of-range LP ticks and re-centers liquidity automatically.", ko: "가격 이탈 시 자동으로 유동성 범위를 재조정하여 수수료 공백을 줄입니다.", hi: "कीमत रेंज से बाहर जाने पर लिक्विडिटी पोजीशन को स्वतः री-सेंटर करता है।" },
    guardrail: { zh: "防止震荡行情反复磨损 Gas 与滑点，必须设最小再平衡冷却时间。", en: "Set minimum cooldown and volatility guards to avoid whipsaw churn.", ko: "횡보장 잦은 수수료 손실을 막기 위해 최소 쿨다운 시간을 설정해야 합니다.", hi: "अनावश्यक गैस खर्च रोकने के लिए न्यूनतम कूलडाउन समय सेट करें।" },
  },
  {
    id: "arb-signal",
    cat: "trading",
    name: { zh: "资金费率套利与 OTC 价差监控代理", en: "Funding-Rate & OTC Spread Alert Agent", ko: "펀딩비·OTC 스프레드 모니터링 에이전트", hi: "फंडिंग-रेट और OTC स्प्रेड एजेंट" },
    custodyRisk: "low",
    mindshareDriver: { zh: "实盘可复现价差捕获率与零爆仓记录", en: "Reproducible spread capture without liquidation", ko: "청산 없는 안정적 스프레드 포착률", hi: "बिना लिक्विडेशन के स्थिर स्प्रेड अवसर" },
    workflow: { zh: "比对 DEX 税后实得与非托管 OTC 挂单价差，推送人工一键确认单。", en: "Compares net DEX output against non-custodial OTC orderbooks and alerts humans to confirm.", ko: "DEX 실수령액과 비수탁 OTC 호가 차이를 비교해 수동 승인 알림을 전송.", hi: "DEX नेट आउटपुट और नॉन-कस्टोडियल OTC कोट की तुलना कर मानव पुष्टि हेतु अलर्ट भेजता है।" },
    guardrail: { zh: "采用“AI 发现 + 人类钱包确认”半自动模式，彻底杜绝自动误成交。", en: "Keep human-in-the-loop signing to eliminate runaway autonomous execution.", ko: "AI 탐지 + 사용자 직접 서명 구조로 오작동 손실을 원천 차단하세요.", hi: "ह्यूमन-इन-द-लूप हस्ताक्षर रखें ताकि ऑटोमेटेड त्रुटि न हो।" },
  },
  {
    id: "mindshare-radar",
    cat: "research",
    name: { zh: "Mindshare 心智份额与叙事轮动投研代理", en: "Mindshare & Narrative Rotation Research Agent", ko: "마인드셰어·내러티브 순환 리서치 에이전트", hi: "Mindshare और नैरेटिव रिसर्च एजेंट" },
    custodyRisk: "zero",
    mindshareDriver: { zh: "高权重加密账号提及增速与 Attention/MCap 偏离度", en: "Smart-account mention velocity & Attention/MCap gap", ko: "핵심 계정 언급 가속도 및 시가총액 대비 관심도 괴리", hi: "स्मार्ट-अकाउंट चर्चा गति और Attention/MCap अनुपात" },
    workflow: { zh: "过滤机器人水军账号，捕捉早期开发者与高质量研究者的注意力迁徙。", en: "Filters bot spam to detect early builder and smart-follower attention shifts.", ko: "봇 계정을 걸러내고 핵심 빌더·리서처의 초기 관심 이동을 포착합니다.", hi: "बॉट स्पैम हटाकर शुरुआती डेवलपर और रिसर्चर रुझान पकड़ता है।" },
    guardrail: { zh: "纯只读免钱包；注意区分“付费推广热搜”与“链上真实资金跟进”。", en: "Zero custody; always validate social mindshare against on-chain inflows.", ko: "지갑 연결 불필요; 유료 홍보와 실제 온체인 자금 유입을 교차 검증하세요.", hi: "जीरो कस्टडी; सोशल चर्चा की पुष्टि हमेशा ऑन-चेन डेटा से करें।" },
  },
  {
    id: "whale-digest",
    cat: "research",
    name: { zh: "巨鲸地址异动与国库日报代理", en: "Whale Flow & Treasury Digest Agent", ko: "고래 지갑 이동·국고 브리핑 에이전트", hi: "व्हेल फ़्लो और ट्रेज़री डाइजेस्ट एजेंट" },
    custodyRisk: "zero",
    mindshareDriver: { zh: "毫秒级大额转入/解锁预警准确率", en: "Low-noise accuracy on major treasury & unlock moves", ko: "대규모 국고·언락 이동 경보의 낮은 오탐률", hi: "बड़े ट्रेज़री और अनलॉक अलर्ट की उच्च सटीकता" },
    workflow: { zh: "自动追踪核心国库、做市商与黑洞销毁地址，每日生成白话摘要。", en: "Tracks protocol treasuries, market makers, and burn addresses into daily plain-language briefs.", ko: "국고·마켓메이커·소각 주소를 자동 추적해 매일 핵심 요약을 생성합니다.", hi: "प्रोटोकॉल ट्रेज़री, मार्केट मेकर और बर्न पतों का दैनिक सरल सारांश तैयार करता है।" },
    guardrail: { zh: "零托管零签名；注意核验地址标签真实性，防止误把交易所归集当抛压。", en: "Read-only; double-check entity labels to avoid misreading internal exchange shuffles.", ko: "읽기 전용; 거래소 내부 이동을 매도로 오인하지 않도록 라벨을 검증하세요.", hi: "रीड-ओनली; एक्सचेंज के आंतरिक ट्रांसफर को सेल-ऑफ़ समझने से बचें।" },
  },
  {
    id: "gov-summary",
    cat: "research",
    name: { zh: "DAO 治理提案与代币经济学审计代理", en: "DAO Governance & Proposal Impact Agent", ko: "DAO 거버넌스 제안·토크노믹스 요약 에이전트", hi: "DAO गवर्नेंस और प्रस्ताव विश्लेषण एजेंट" },
    custodyRisk: "zero",
    mindshareDriver: { zh: "提前预警暗藏增发/改费率条款的治理提案", en: "Early warning on hidden fee-switch or mint proposals", ko: "숨겨진 발행·수수료 변경 거버넌스 제안 조기 경보", hi: "छिपे हुए मिंट या शुल्क बदलाव प्रस्तावों की अग्रिम चेतावनी" },
    workflow: { zh: "解析长篇链上治理提案和合约升级 calldata，高亮对持币人的真实影响。", en: "Parses long governance forums and upgrade calldata to highlight holder impact.", ko: "방대한 거버넌스 포럼과 업그레이드 calldata를 요약해 핵심 영향을 표시합니다.", hi: "लंबे DAO प्रस्तावों और अपग्रेड calldata का सार निकालकर प्रभाव बताता है।" },
    guardrail: { zh: "零托管；重大投票前仍应核对官方 Snapshot / 链上原始合约。", en: "Read-only; verify critical votes against primary governance contracts.", ko: "읽기 전용; 중요 투표 전 공식 원본 제안서를 최종 확인하세요.", hi: "रीड-ओनली; महत्वपूर्ण वोट से पहले मूल कॉन्ट्रैक्ट सत्यापित करें।" },
  },
  {
    id: "phishing-guard",
    cat: "security",
    name: { zh: "交易前模拟与钓鱼签名拦截代理", en: "Pre-Sign Transaction Simulation & Phishing Agent", ko: "서명 전 시뮬레이션·피싱 차단 에이전트", hi: "प्री-साइन सिम्युलेशन और फ़िशिंग गार्ड एजेंट" },
    custodyRisk: "zero",
    mindshareDriver: { zh: "高仿域名、Permit2 盗币与 EIP-7702 劫持实时拦截率", en: "Real-time block rate on Permit2 & EIP-7702 drainers", ko: "Permit2·EIP-7702 악성 드레이너 실시간 차단율", hi: "Permit2 और EIP-7702 ड्रेनर को रियल-टाइम रोकने की दर" },
    workflow: { zh: "在用户点确认前模拟执行 calldata，直接用大白话提示“你将失去全部 DAI”。", en: "Simulates calldata pre-signature and warns in plain text if tokens will exit unexpectedly.", ko: "서명 전 트랜잭션을 시뮬레이션해 비정상 자산 유출을 쉬운 말로 경고합니다.", hi: "हस्ताक्षर से पहले ट्रांजैक्शन सिम्युलेट कर अप्रत्याशित फंड निकासी की चेतावनी देता है।" },
    guardrail: { zh: "零私钥权限；永远不要向安全插件输入助记词。", en: "Zero key access; legitimate security agents never ask for your seed phrase.", ko: "개인키 권한 없음; 정상 보안 도구는 절대 시드 구문을 요구하지 않습니다.", hi: "निजी कुंजी की जरूरत नहीं; असली सुरक्षा एजेंट कभी सीड वाक्यांश नहीं मांगते।" },
  },
  {
    id: "audit-copilot",
    cat: "security",
    name: { zh: "智能合约漏洞扫描与权限体检代理", en: "Smart Contract Vulnerability & Admin-Key Auditor", ko: "스마트 컨트랙트 취약점·관리자 권한 감사 에이전트", hi: "स्मार्ट कॉन्ट्रैक्ट ऑडिट और एडमिन-की एजेंट" },
    custodyRisk: "zero",
    mindshareDriver: { zh: "自动识别重入、任意增发、黑名单与隐藏税率后门", en: "Flags reentrancy, arbitrary mint, honeypot tax & proxy traps", ko: "재진입·임의 발행·허니팟 매도 차단 코드 자동 탐지", hi: "रीएंट्रेंसी, मनमाने मिंट और हनीपॉट टैक्स की पहचान" },
    workflow: { zh: "读取公开已验证合约源码或字节码，输出权限矩阵与安全评分。", en: "Analyzes verified source or bytecode to output owner-privilege maps and risk flags.", ko: "공개 소스·바이트코드를 분석해 관리자 권한과 취약점 리포트를 제공합니다.", hi: "पब्लिक बाइटकोड का विश्लेषण कर एडमिन अधिकार और जोखिम रिपोर्ट देता है।" },
    guardrail: { zh: "AI 审计是高效初筛，大额资金交互前仍应核对人工专业审计与链上时间沉淀。", en: "Great first filter; pair with independent human audits and Lindy battle-testing.", ko: "AI 감사는 1차 필터로 활용하고 대규모 자금은 전문 감사 이력을 함께 확인하세요.", hi: "इसे प्रथम जांच के रूप में लें और बड़ी राशि के लिए स्वतंत्र ऑडिट अवश्य देखें।" },
  },
  {
    id: "approval-watchdog",
    cat: "security",
    name: { zh: "地址授权与 EIP-7702 持续巡检哨兵", en: "Continuous Approval & EIP-7702 Watchdog Agent", ko: "토큰 승인·EIP-7702 상시 감시 워치독 에이전트", hi: "अप्रूवल और EIP-7702 निगरानी एजेंट" },
    custodyRisk: "zero",
    mindshareDriver: { zh: "在历史老协议被黑前第一时间提醒撤销高危授权", en: "Instant alerts to revoke approvals whenever legacy protocols suffer exploits", ko: "과거 승인한 프로토콜 해킹 시 즉각 승인 해제 알림 발송", hi: "पुराने प्रोटोकॉल हैक होते ही तुरंत अप्रूवल रद्द करने का अलर्ट" },
    workflow: { zh: "仅监听公开 0x 地址的 Approval 事件与 `eth_getCode` 变化并推送告警。", en: "Watches public 0x Approval logs and `eth_getCode` state changes read-only.", ko: "공개 0x 주소의 승인 이벤트와 `eth_getCode` 변화만 읽기 전용으로 감시합니다.", hi: "केवल पब्लिक 0x पते के Approval लॉग और `eth_getCode` बदलाव की निगरानी करता है।" },
    guardrail: { zh: "纯只读监控；收到告警后亲自前往可信入口（如 ailgns.dev/#/revoke）核实处理。", en: "Read-only monitoring; act on alerts only via verified bookmark URLs like ailgns.dev/#/revoke.", ko: "읽기 전용 감시; 알림 수신 시 반드시 공식 북마크(ailgns.dev/#/revoke)에서 처리하세요.", hi: "रीड-ओनली अलर्ट; हमेशा सत्यापित URL (ailgns.dev/#/revoke) से ही कार्रवाई करें।" },
  },
];

export function CookieAiAgents({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<"all" | AgentCat>("all");
  const [q, setQ] = useState("");
  const [mindsharePct, setMindsharePct] = useState(2.4);
  const [agentMcap, setAgentMcap] = useState(45); // $M

  const ratio = agentMcap > 0 ? (mindsharePct / agentMcap) * 100 : 0;
  const query = q.trim().toLowerCase();

  const filtered = AGENT_ARCHETYPES.filter((a) => {
    if (cat !== "all" && a.cat !== cat) return false;
    if (!query) return true;
    return (
      pick(a.name, lang).toLowerCase().includes(query) ||
      pick(a.workflow, lang).toLowerCase().includes(query) ||
      pick(a.guardrail, lang).toLowerCase().includes(query)
    );
  });

  const catLabels: Record<"all" | AgentCat, L4> = {
    all: { zh: "全部代理 (9)", en: "All Agents (9)", ko: "전체 (9)", hi: "सभी (9)" },
    trading: { zh: "AI 交易代理", en: "Trading Agents", ko: "트레이딩 에이전트", hi: "ट्रेडिंग एजेंट्स" },
    research: { zh: "AI 投研代理", en: "Research Agents", ko: "리서치 에이전트", hi: "रिसर्च एजेंट्स" },
    security: { zh: "AI 安全代理", en: "Security Agents", ko: "보안 에이전트", hi: "सुरक्षा एजेंट्स" },
  };

  return (
    <div className="space-y-6">
      {/* Mindshare Metric Explainer & Mini-Calculator */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
          <Bot className="h-5 w-5 text-[var(--wk-cobalt)]" />
          {pick(
            {
              zh: "心智份额（Mindshare）核心指标与注意力估值速测",
              en: "Mindshare Metrics Dictionary & Attention-to-MCap Gauge",
              ko: "마인드셰어(Mindshare) 핵심 지표 & 관심도 대비 시총 계산기",
              hi: "Mindshare मीट्रिक्स शब्दकोश और Attention-to-MCap विश्लेषक",
            },
            lang
          )}
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-12">
          <div className="space-y-2.5 text-xs md:col-span-7">
            <div className="rounded-lg border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-3">
              <strong className="text-[var(--wk-cobalt)]">Mindshare %</strong> —{" "}
              {pick(
                {
                  zh: "高权重加密原生账号与开发者讨论中，该 AI 代理占据的加权注意力占比（剔除水军刷屏）。",
                  en: "Weighted share of high-signal crypto-native conversation captured by an agent (bot-filtered).",
                  ko: "봇 스팸을 제외한 핵심 크립토 계정 논의에서 특정 에이전트가 차지하는 관심 점유율(%).",
                  hi: "बॉट स्पैम हटाने के बाद गुणवत्तापूर्ण क्रिप्टो चर्चा में किसी एजेंट की हिस्सेदारी (%)।",
                },
                lang
              )}
            </div>
            <div className="rounded-lg border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-3">
              <strong className="text-[var(--wk-cobalt)]">Attention / MCap</strong> —{" "}
              {pick(
                {
                  zh: "单位市值所捕获的心智份额效率：高心智+低市值往往具备关注度差，但必须核对真实链上调用。",
                  en: "Mindshare efficiency per $100M market cap—always validate attention against on-chain tool calls.",
                  ko: "시가총액 대비 관심 점유율 효율—반드시 실제 온체인 도구 호출량과 함께 확인하세요.",
                  hi: "प्रति $100M मार्केट कैप पर Mindshare दक्षता—ऑन-चेन उपयोग से पुष्टि जरूर करें।",
                },
                lang
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)]/50 p-4 md:col-span-5">
            <div className="grid grid-cols-2 gap-2.5">
              <label className="text-[11px] font-bold text-[var(--wk-ink-muted)]">
                Mindshare (%)
                <input
                  type="number"
                  min={0.1}
                  max={50}
                  step={0.1}
                  value={mindsharePct}
                  onChange={(e) => setMindsharePct(Math.max(0.1, Number(e.target.value) || 0.1))}
                  className="font-mono-code mt-1 min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2.5 text-sm"
                />
              </label>
              <label className="text-[11px] font-bold text-[var(--wk-ink-muted)]">
                MCap ($M)
                <input
                  type="number"
                  min={1}
                  step={5}
                  value={agentMcap}
                  onChange={(e) => setAgentMcap(Math.max(1, Number(e.target.value) || 1))}
                  className="font-mono-code mt-1 min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2.5 text-sm"
                />
              </label>
            </div>
            <div className="mt-3 rounded-lg border border-[var(--wk-border)] bg-white p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[var(--wk-ink-muted)]">Mindshare / $100M MCap</span>
                <span className="font-mono-code text-lg font-extrabold text-[var(--wk-cobalt)]">
                  {ratio.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Agent Directory */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(["all", "trading", "research", "security"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`min-h-[36px] cursor-pointer rounded-lg border px-3 text-xs font-semibold ${
                  cat === c
                    ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt)] text-white"
                    : "border-[var(--wk-border)] bg-[var(--wk-sidebar)] text-[var(--wk-ink-muted)] hover:border-[var(--wk-cobalt)]"
                }`}
              >
                {pick(catLabels[c], lang)}
              </button>
            ))}
          </div>
          <div className="relative sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--wk-ink-subtle)]" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={pick(
                { zh: "搜索交易 / 审计 / 7702...", en: "Search DCA, audit, 7702...", ko: "DCA, 감사, 7702 검색...", hi: "DCA, ऑडिट, 7702 खोजें..." },
                lang
              )}
              className="min-h-[36px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white pl-9 pr-3 text-xs"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => {
            const riskBadge =
              a.custodyRisk === "zero"
                ? { cls: "bg-emerald-50 text-emerald-700 border-emerald-200", text: pick({ zh: "零托管只读", en: "Zero Custody", ko: "무수탁 읽기전용", hi: "जीरो कस्टडी" }, lang) }
                : a.custodyRisk === "low"
                  ? { cls: "bg-blue-50 text-blue-700 border-blue-200", text: pick({ zh: "人工确认签", en: "Human-Signed", ko: "수동 서명", hi: "मानव-हस्ताक्षर" }, lang) }
                  : { cls: "bg-amber-50 text-amber-800 border-amber-200", text: pick({ zh: "需隔离热钱包", en: "Hot Wallet Risk", ko: "격리 지갑 필수", hi: "आइसोलेटेड वॉलेट" }, lang) };
            return (
              <article
                key={a.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/40 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[var(--wk-cobalt)]">
                      {pick(catLabels[a.cat], lang)}
                    </span>
                    <span className={`rounded border px-2 py-0.5 font-bold ${riskBadge.cls}`}>
                      {riskBadge.text}
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-[var(--wk-ink)]">{pick(a.name, lang)}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                    {pick(a.workflow, lang)}
                  </p>
                </div>
                <div className="mt-3 rounded-lg border border-[var(--wk-border)] bg-white p-2.5 text-[11px] leading-relaxed text-[var(--wk-ink)]">
                  <strong className="text-[var(--wk-cobalt)]">
                    {pick({ zh: "安全边界：", en: "Guardrail: ", ko: "보안 수칙: ", hi: "सुरक्षा नियम: " }, lang)}
                  </strong>
                  {pick(a.guardrail, lang)}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * PRODUCT 9: Rekt News Benchmark — Classic Exploit Postmortems & Self-Audit
 * ============================================================================ */

type HackCat = "phishing" | "bridge" | "seed" | "approval" | "support";

interface PostmortemCase {
  id: string;
  cat: HackCat;
  severity: "critical" | "high";
  title: L4;
  sectorLoss: string;
  anatomy: L4;
  redFlag: L4;
  defense: L4;
}

const POSTMORTEMS: PostmortemCase[] = [
  {
    id: "pm-phishing",
    cat: "phishing",
    severity: "critical",
    title: { zh: "钓鱼离线签名：Permit / Permit2 / Seaport 零 Gas 盗币", en: "Gasless Phishing Signatures (Permit / Permit2 / Seaport)", ko: "가스비 없는 피싱 서명 (Permit / Permit2 / Seaport)", hi: "बिना गैस फ़िशिंग सिग्नेचर (Permit / Permit2)" },
    sectorLoss: "$500M+ retail annual vector",
    anatomy: {
      zh: "攻击者通过高仿空投页、搜索引擎广告或被盗官推诱导用户签署 EIP-712 结构化授权，自己代付 Gas 调用 transferFrom 瞬间掏空 USDC/DAI/NFT。",
      en: "Lookalike airdrop sites or compromised X accounts trick users into signing EIP-712 Permits; drainers pay gas themselves to sweep stablecoins and NFTs.",
      ko: "가짜 에어드랍·사칭 계정이 EIP-712 Permit 서명을 유도한 뒤 공격자가 가스를 대신 내고 자산을 전액 출금합니다.",
      hi: "नकली एयरड्रॉप साइट्स EIP-712 Permit सिग्नेचर करवाती हैं और हमलावर खुद गैस देकर पूरा बैलेंस निकाल लेता है।",
    },
    redFlag: {
      zh: "弹窗出现 Permit / PermitBatch / spender 且网站域名带生僻后缀（如 .fun / .top）。",
      en: "Signature popup shows Permit/spender on an unfamiliar lookalike domain.",
      ko: "낯선 도메인에서 Permit·spender·deadline 서명을 요구함.",
      hi: "अनजान डोमेन पर Permit / spender पॉपअप दिखना।",
    },
    defense: {
      zh: "只从书签访问主域 https://ailgns.dev/?from=lgnswiki；拒绝一切非必要离线授权签名。",
      en: "Bookmark verified URLs only and reject every unexpected off-chain Permit prompt.",
      ko: "공식 북마크만 사용하고 불명확한 오프체인 Permit 서명은 즉시 거절하세요.",
      hi: "केवल बुकमार्क किए गए आधिकारिक URL का उपयोग करें और अनजान Permit अस्वीकार करें।",
    },
  },
  {
    id: "pm-bridge",
    cat: "bridge",
    severity: "critical",
    title: { zh: "跨链桥多签私钥失守与验证合约逻辑漏洞", en: "Cross-Chain Bridge Multisig & Proof Verification Exploits", ko: "크로스체인 브리지 멀티시그·검증 컨트랙트 해킹", hi: "क्रॉस-चेन ब्रिज मल्टीसिग और सत्यापन हैक" },
    sectorLoss: "$2.5B+ cumulative DeFi history",
    anatomy: {
      zh: "外部多签桥因签名节点遭社会工程学渗透或 Merkle 证明边界条件缺陷，导致黑客凭空铸造巨额映射资产并砸穿流动性池。",
      en: "Compromised validator keys or faulty proof verification let attackers mint unbacked wrapped assets and drain locked reserves.",
      ko: "외부 검증자 키 탈취나 증명 로직 결함으로 담보 없는 래핑 토큰이 대량 발행되어 금고가 탈취됩니다.",
      hi: "वैलिडेटर कुंजी चोरी या प्रूफ़ बग से हमलावर बिना बैकिंग वाले रैप्ड टोकन मिंट कर पूल खाली कर देते हैं।",
    },
    redFlag: {
      zh: "不知名的第三方高返利桥、仅 2/3 或 3/5 匿名多签保管数千万资产。",
      en: "Unverified small multisig bridges holding massive TVL with opaque signers.",
      ko: "익명 소수 멀티시그로 대규모 자금을 보관하는 비검증 제3자 브리지.",
      hi: "अज्ञात मल्टीसिग वाले असत्यापित थर्ड-पार्टी ब्रिज।",
    },
    defense: {
      zh: "大额跨链优先规范桥与高信誉路由，到账后及时换回目标链原生资产，不长期留存偏门映射币。",
      en: "Prefer canonical bridges, convert wrapped assets to native tokens promptly, and split large transfers.",
      ko: "공식 브리지를 우선하고 도착 후 네이티브 자산으로 전환해 래핑 리스크를 줄이세요.",
      hi: "कैनोनिकल ब्रिज चुनें और प्राप्त होते ही नेटिव एसेट में बदलें।",
    },
  },
  {
    id: "pm-seed",
    cat: "seed",
    severity: "critical",
    title: { zh: "私钥 / 助记词泄露：相册截图、剪贴板木马与假钱包 App", en: "Seed Phrase Leaks: Cloud Screenshots, Clipboard Malware & Fake Wallets", ko: "시드 구문 유출: 사진첩 캡처·클립보드 악성코드·가짜 지갑", hi: "सीड लीक: स्क्रीनशॉट, क्लिपबोर्ड मैलवेयर और नकली वॉलेट" },
    sectorLoss: "Irreversible 100% wipeout",
    anatomy: {
      zh: "把助记词拍进手机相册同步云盘、复制到微信收藏、或从非官方应用商店下载植入后门的钱包安装包，导致全链地址在数秒内被批量清空。",
      en: "OCR malware scans cloud photo backups while trojanized wallet downloads exfiltrate seeds at creation time.",
      ko: "클라우드 사진첩 자동 OCR 스캔과 변조된 지갑 앱이 생성 즉시 시드 구문을 탈취합니다.",
      hi: "मैलवेयर क्लाउड फोटो स्कैन करते हैं और नकली वॉलेट ऐप बनते ही सीड वाक्यांश चुरा लेते हैं।",
    },
    redFlag: {
      zh: "任何网页或客服让你输入 12/24 词“修复卡顿/同步节点/领取补偿”。",
      en: "Any webpage or helper asking for 12/24 words to 'sync node' or 'fix stuck tx'.",
      ko: "노드 동기화·오류 복구를 명목으로 12/24단어 입력을 요구하는 모든 페이지.",
      hi: "'नोड सिंक' या 'त्रुटि सुधार' के नाम पर 12/24 शब्द मांगने वाली कोई भी साइट।",
    },
    defense: {
      zh: "纯物理离线抄写助记词；主力资金与日常交互热钱包物理隔离；只从官方渠道验证签名下载钱包。",
      en: "Store seeds offline only, separate cold savings from daily hot wallets, and verify official wallet builds.",
      ko: "시드 구문은 종이·스틸로 오프라인 보관하고 주력 자산과 일상 지갑을 분리하세요.",
      hi: "सीड को केवल ऑफ़लाइन रखें और मुख्य फंड को दैनिक वॉलेट से अलग रखें।",
    },
  },
  {
    id: "pm-approval",
    cat: "approval",
    severity: "high",
    title: { zh: "历史无限额 ERC-20 授权在旧合约被黑后遭秋后算账", en: "Dormant Unlimited ERC-20 Approvals Drained Months Later", ko: "방치된 무제한 ERC-20 승인의 시간차 연쇄 탈취", hi: "पुराने अनलिमिटेड ERC-20 अप्रूवल से महीनों बाद चोरी" },
    sectorLoss: "Thousands of inactive wallets hit",
    anatomy: {
      zh: "用户半年前给某老版聚合器或挖矿合约点过“无限授权（MAX_UINT256）”，后来早就不用了，但该旧合约某天被黑客攻破，攻击者批量扫空所有历史授权地址钱包里的余额。",
      en: "You approved MAX_UINT256 to a router months ago and forgot; when that router is later exploited, attackers sweep every wallet that never revoked.",
      ko: "수개월 전 승인한 구형 컨트랙트가 해킹되면 승인을 해제하지 않은 모든 지갑의 잔액이 일괄 인출됩니다.",
      hi: "महीनों पहले दिया गया अनलिमिटेड अप्रूवल पुराने कॉन्ट्रैक्ट के हैक होने पर पूरे वॉलेट को खाली करवा सकता है।",
    },
    redFlag: {
      zh: "钱包里堆满几十条早已不再使用的无限额 ERC-20 / NFT 授权记录。",
      en: "Wallet holds dozens of forgotten unlimited allowances to old DeFi contracts.",
      ko: "더 이상 쓰지 않는 과거 DeFi 무제한 승인이 수십 건 방치된 상태.",
      hi: "वॉलेट में पुराने और निष्क्रिय DeFi कॉन्ट्रैक्ट्स के कई अनलिमिटेड अप्रूवल पड़े होना।",
    },
    defense: {
      zh: "按月定期前往 ailgns.dev/#/revoke 体检并一键撤销所有闲置无限授权。",
      en: "Audit monthly and revoke all unused unlimited allowances at ailgns.dev/#/revoke.",
      ko: "매달 ailgns.dev/#/revoke에서 미사용 무제한 승인을 정기 점검·해제하세요.",
      hi: "हर महीने ailgns.dev/#/revoke पर जाकर पुराने अनलिमिटेड अप्रूवल रद्द करें।",
    },
  },
  {
    id: "pm-support",
    cat: "support",
    severity: "critical",
    title: { zh: "假官方客服私聊、远控软件与盗币木马 APK", en: "Fake Official Support DMs, Remote-Control & Trojan APKs", ko: "가짜 공식 고객센터 DM·원격제어·트로이목마 APK", hi: "नकली सपोर्ट DM, रिमोट कंट्रोल और ट्रोजन APK" },
    sectorLoss: "Top social-engineering threat in 2026–2027",
    anatomy: {
      zh: "骗子在群里盯梢求助新手，立即私聊冒充“技术客服”发来「会议视频播放器.apk」或诱导开启屏幕共享/远程控制，直接接管手机钱包并索要“解冻费”。",
      en: "Scammers monitor public chats for help questions, DM immediately as 'official tech support', send trojan APKs or request screen-sharing, and demand fake 'unfreeze deposits'.",
      ko: "채팅방 질문자에게 즉시 DM으로 접근해 가짜 APK 설치나 화면 공유·동결 해제 송금을 유도합니다.",
      hi: "स्कैमर ग्रुप में मदद मांगने वालों को तुरंत DM करते हैं, नकली APK या स्क्रीन-शेयरिंग और अनफ़्रीज़ शुल्क मांगते हैं।",
    },
    redFlag: {
      zh: "陌生账号主动私聊发 .apk / .exe 安装包、要求开向日葵/ToDesk 远控或转币验证。",
      en: "Unsolicited DM sending .apk/.exe files, requesting screen-share, or demanding verification transfers.",
      ko: "먼저 DM을 보내 APK/EXE 설치, 화면 공유, 검증 송금을 요구하는 경우.",
      hi: "अनचाहे DM में APK/EXE फ़ाइल, स्क्रीन शेयर या वेरिफिकेशन ट्रांसफर मांगना।",
    },
    defense: {
      zh: "立刻拉黑！官方绝不主动私聊、绝不发陌生 APK、绝不收任何解冻费，仅认官网内置工单与客服。",
      en: "Block immediately! Real teams never DM first, never send APKs, and never charge unfreeze fees.",
      ko: "즉시 차단하세요! 공식 팀은 먼저 DM하지 않으며 APK나 동결 해제 비용을 절대 요구하지 않습니다.",
      hi: "तुरंत ब्लॉक करें! असली टीम कभी पहले DM नहीं करती और न ही कोई APK या अनफ़्रीज़ शुल्क मांगती है।",
    },
  },
];

const AUDIT_HABITS: Array<{ id: string; safeLabel: L4 }> = [
  {
    id: "h1",
    safeLabel: {
      zh: "我的助记词/私钥从未截图、未存入微信/云盘，仅物理离线备份。",
      en: "My seed phrase has never been screenshotted or stored in cloud/chat—offline backup only.",
      ko: "시드 구문을 캡처하거나 클라우드·메신저에 저장한 적이 없으며 오프라인으로만 보관합니다.",
      hi: "मेरा सीड वाक्यांश कभी स्क्रीनशॉट या क्लाउड में नहीं रखा गया—केवल ऑफ़लाइन बैकअप।",
    },
  },
  {
    id: "h2",
    safeLabel: {
      zh: "我的主力囤币钱包与日常交互/空投测试热钱包完全隔离。",
      en: "My main savings wallet is completely isolated from daily dApp/testing hot wallets.",
      ko: "주력 보관 지갑과 일상 DeFi·테스트용 핫월렛을 완전히 분리해 사용합니다.",
      hi: "मेरा मुख्य वॉलेट दैनिक dApp/टेस्टिंग हॉट वॉलेट से पूरी तरह अलग है।",
    },
  },
  {
    id: "h3",
    safeLabel: {
      zh: "过去 30 天内我核查并清理过闲置的无限额 ERC-20 / NFT 授权。",
      en: "I audited and revoked unused unlimited ERC-20 / NFT approvals within the last 30 days.",
      ko: "최근 30일 이내에 미사용 무제한 ERC-20·NFT 승인을 점검하고 해제했습니다.",
      hi: "मैंने पिछले 30 दिनों में पुराने अनलिमिटेड ERC-20/NFT अप्रूवल जांचकर रद्द किए हैं।",
    },
  },
  {
    id: "h4",
    safeLabel: {
      zh: "我对 Permit / Permit2 / EIP-7702 弹窗会逐字核对域名与目标合约，不盲点签名。",
      en: "I inspect domain and target contract before signing any Permit, Permit2, or EIP-7702 prompt.",
      ko: "Permit·Permit2·EIP-7702 서명 전 도메인과 대상 컨트랙트를 반드시 대조합니다.",
      hi: "मैं किसी भी Permit, Permit2 या EIP-7702 पॉपअप पर साइन करने से पहले डोमेन व कॉन्ट्रैक्ट जांचता हूँ।",
    },
  },
  {
    id: "h5",
    safeLabel: {
      zh: "我绝不安装聊天群/私聊发来的未知 APK/EXE，也绝不听信私聊“客服”转账。",
      en: "I never install APK/EXE files from DMs/chats and ignore unsolicited 'support' messages.",
      ko: "메신저로 받은 출처 불명 APK/EXE를 설치하지 않으며 먼저 온 고객센터 DM을 차단합니다.",
      hi: "मैं DM से मिले किसी APK/EXE को इंस्टॉल नहीं करता और अनजान सपोर्ट संदेशों को ब्लॉक करता हूँ।",
    },
  },
  {
    id: "h6",
    safeLabel: {
      zh: "我只通过浏览器书签访问官网（如 ailgns.dev），绝不从搜索引擎广告位点进钱包页。",
      en: "I access official dApps via verified bookmarks (e.g., ailgns.dev) rather than search ads.",
      ko: "검색 광고가 아닌 검증된 북마크(ailgns.dev 등)로만 공식 사이트에 접속합니다.",
      hi: "मैं सर्च विज्ञापनों के बजाय केवल सत्यापित बुकमार्क (जैसे ailgns.dev) से साइट खोलता हूँ।",
    },
  },
];

export function RektPostmortems({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<"all" | HackCat>("all");
  const [checked, setChecked] = useState<Record<string, boolean>>({ h1: true, h5: true, h6: true });

  const catLabels: Record<"all" | HackCat, L4> = {
    all: { zh: "全部 5 类案件", en: "All 5 Vectors", ko: "전체 5유형", hi: "सभी 5 श्रेणियाँ" },
    phishing: { zh: "钓鱼签名", en: "Phishing Sig", ko: "피싱 서명", hi: "फ़िशिंग सिग्नेचर" },
    bridge: { zh: "跨链桥漏洞", en: "Bridge Hacks", ko: "브리지 해킹", hi: "ब्रिज हैक" },
    seed: { zh: "私钥泄露", en: "Seed Leaks", ko: "시드 유출", hi: "सीड लीक" },
    approval: { zh: "无限授权", en: "Unlimited Approve", ko: "무제한 승인", hi: "अनलिमिटेड अप्रूवल" },
    support: { zh: "假客服木马", en: "Fake Support", ko: "가짜 고객센터", hi: "नकली सपोर्ट" },
  };

  const rows = POSTMORTEMS.filter((p) => cat === "all" || p.cat === cat);
  const safeCount = AUDIT_HABITS.filter((h) => checked[h.id]).length;
  const safetyScore = Math.round((safeCount / AUDIT_HABITS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Interactive Red/Black Exposure Self-Check */}
      <section className="rounded-xl border border-rose-200 bg-rose-50/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-[var(--wk-ink)]">
              <ShieldAlert className="h-5 w-5 text-[var(--wk-danger)]" />
              {pick(
                {
                  zh: "散户防盗红黑榜自查（勾选你已做到的安全习惯）",
                  en: "Retail Anti-Theft Self-Audit (Check Your Active Safeguards)",
                  ko: "개인 투자자 도난 방지 자가 점검 (실천 중인 항목 체크)",
                  hi: "रिटेल एंटी-थेफ्ट सेल्फ-ऑडिट (अपनी सुरक्षा आदतें चुनें)",
                },
                lang
              )}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[var(--wk-ink-muted)]">
              {pick({ zh: "当前防盗分：", en: "Safety Score:", ko: "안전 점수:", hi: "सुरक्षा स्कोर:" }, lang)}
            </span>
            <span
              className={`font-mono-code rounded-full px-3 py-1 text-sm font-extrabold ${
                safetyScore >= 85
                  ? "bg-emerald-100 text-emerald-800"
                  : safetyScore >= 50
                    ? "bg-amber-100 text-amber-800"
                    : "bg-rose-100 text-rose-700"
              }`}
            >
              {safetyScore} / 100
            </span>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 md:grid-cols-2">
          {AUDIT_HABITS.map((h) => {
            const on = !!checked[h.id];
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setChecked((prev) => ({ ...prev, [h.id]: !prev[h.id] }))}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-left text-xs transition-colors ${
                  on
                    ? "border-emerald-300 bg-white text-[var(--wk-ink)]"
                    : "border-rose-200 bg-white/80 text-[var(--wk-ink-muted)]"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    on
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  {on && <Check className="h-3 w-3" />}
                </span>
                <span className="leading-relaxed">{pick(h.safeLabel, lang)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--wk-border)] bg-white p-3.5 text-xs">
          <span className="text-[var(--wk-ink-muted)]">
            {safetyScore < 100
              ? pick(
                  {
                    zh: `仍有 ${AUDIT_HABITS.length - safeCount} 项高危短板未补齐，建议立即体检并撤销多余授权！`,
                    en: `${AUDIT_HABITS.length - safeCount} exposure gap(s) remaining—audit and revoke unused approvals now.`,
                    ko: `${AUDIT_HABITS.length - safeCount}개의 보안 취약 항목이 남아 있습니다. 즉시 승인을 점검하세요.`,
                    hi: `${AUDIT_HABITS.length - safeCount} सुरक्षा कमियां शेष हैं—अभी अप्रूवल जांचें और रद्द करें।`,
                  },
                  lang
                )
              : pick(
                  {
                    zh: "6 项核心防线全部达标！仍建议每月定期做一次只读授权巡检。",
                    en: "All 6 core defenses active! Keep up monthly read-only allowance audits.",
                    ko: "6대 핵심 방어 수칙을 모두 실천 중입니다! 월 1회 정기 점검을 유지하세요.",
                    hi: "सभी 6 प्रमुख सुरक्षा नियम सक्रिय हैं! मासिक जांच जारी रखें।",
                  },
                  lang
                )}
          </span>
          <a
            href="https://ailgns.dev/?from=lgnswiki#/revoke"
            target="_blank"
            rel="noopener noreferrer"
            className="wk-btn-primary text-xs"
          >
            {pick({ zh: "一键清理高危授权 (#/revoke)", en: "Revoke Approvals (#/revoke)", ko: "위험 승인 해제 (#/revoke)", hi: "अप्रूवल रद्द करें (#/revoke)" }, lang)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Postmortem Case Encyclopedia */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "phishing", "bridge", "seed", "approval", "support"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`min-h-[36px] cursor-pointer rounded-lg border px-3 text-xs font-semibold ${
                cat === c
                  ? "border-[var(--wk-danger)] bg-[var(--wk-danger)] text-white"
                  : "border-[var(--wk-border)] bg-[var(--wk-sidebar)] text-[var(--wk-ink-muted)] hover:border-[var(--wk-danger)]"
              }`}
            >
              {pick(catLabels[c], lang)}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {rows.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/40 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[var(--wk-ink)]">{pick(item.title, lang)}</h3>
                <span className="font-mono-code rounded bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                  {item.sectorLoss}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                {pick(item.anatomy, lang)}
              </p>
              <div className="mt-3 grid gap-2.5 md:grid-cols-2 text-xs">
                <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-rose-950">
                  <div className="flex items-center gap-1 font-bold text-rose-700">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    {pick({ zh: "黑榜红旗信号", en: "Red-Flag Signal", ko: "위험 적신호", hi: "रेड-फ्लैग संकेत" }, lang)}
                  </div>
                  <p className="mt-1">{pick(item.redFlag, lang)}</p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-950">
                  <div className="flex items-center gap-1 font-bold text-emerald-800">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    {pick({ zh: "红榜防盗铁律", en: "Gold-Standard Defense", ko: "표준 방어 원칙", hi: "मानक सुरक्षा नियम" }, lang)}
                  </div>
                  <p className="mt-1">{pick(item.defense, lang)}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * PRODUCT 10: Alchemy Docs Benchmark — EVM / ERC-20 / Permit2 / EIP-7702 Ref
 * ============================================================================ */

function decimalToBigInt(raw: string, decimals: number): bigint | null {
  const s = raw.trim().replace(/,/g, "");
  if (!s) return null;
  if (!/^\d+(\.\d*)?$/.test(s)) return null;
  const [intPart, fracPart = ""] = s.split(".");
  const padded = (fracPart + "0".repeat(decimals)).slice(0, decimals);
  try {
    return BigInt((intPart || "0") + padded);
  } catch {
    return null;
  }
}

function bigIntToDecimal(val: bigint, decimals: number): string {
  if (decimals === 0) return val.toString();
  const s = val.toString().padStart(decimals + 1, "0");
  const intPart = s.slice(0, s.length - decimals);
  const fracPart = s.slice(s.length - decimals).replace(/0+$/, "");
  return fracPart ? `${intPart}.${fracPart}` : intPart;
}

interface EvmEventRow {
  name: string;
  standard: string;
  signature: string;
  topic0: string;
  note: L4;
}

const EVM_EVENTS: EvmEventRow[] = [
  {
    name: "ERC-20 / ERC-721 Transfer",
    standard: "ERC-20 / 721",
    signature: "Transfer(address,address,uint256)",
    topic0: "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
    note: {
      zh: "标准代币/NFT 转账日志；from=0x0 为铸造，to=0x0/0xdEaD 为销毁。",
      en: "Canonical token transfer log; from=0x0 indicates mint, to=0x0/0xdEaD indicates burn.",
      ko: "표준 토큰·NFT 전송 로그 (from=0x0 발행, to=0x0/dEaD 소각).",
      hi: "मानक टोकन ट्रांसफर लॉग (from=0x0 मिंट, to=0x0/dEaD बर्न)।",
    },
  },
  {
    name: "ERC-20 Approval",
    standard: "ERC-20",
    signature: "Approval(address,address,uint256)",
    topic0: "0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925",
    note: {
      zh: "授权日志：若 data 为 ffff...ffff（MAX_UINT256）即代表无限额授权！",
      en: "Allowance grant log; data = ffff...ffff (MAX_UINT256) indicates an unlimited approval.",
      ko: "승인 로그; data가 ffff...ffff(MAX_UINT256)이면 무제한 승인 상태입니다.",
      hi: "अप्रूवल लॉग; data = ffff...ffff (MAX_UINT256) का अर्थ अनलिमिटेड अप्रूवल है।",
    },
  },
  {
    name: "ERC-721 / 1155 ApprovalForAll",
    standard: "NFT",
    signature: "ApprovalForAll(address,address,bool)",
    topic0: "0x17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31",
    note: {
      zh: "全系列 NFT 操作授权，常见于钓鱼盗取整个系列资产的签名前置。",
      en: "Grants operator access to an entire NFT collection—high-value phishing target.",
      ko: "컬렉션 전체 NFT 전송 권한 부여 이벤트로 피싱 주요 표적입니다.",
      hi: "पूरे NFT कलेक्शन की अनुमति—फ़िशिंग का प्रमुख लक्ष्य।",
    },
  },
  {
    name: "Permit2 Approval",
    standard: "Permit2",
    signature: "Approval(address,address,address,uint160,uint48)",
    topic0: "0xc6a377bfc4eb120024a8ac08eef205be16b817020812c73223e81d1bdb9708ec",
    note: {
      zh: "Uniswap Permit2 合约（0x000000000022D473030F116dDEE9F6B43aC78BA3）的带过期时间额度授权事件。",
      en: "Uniswap Permit2 expiring allowance grant event—check spender & expiration timestamp.",
      ko: "Uniswap Permit2 만료 시간 포함 승인 이벤트.",
      hi: "Uniswap Permit2 समय-सीमा आधारित अप्रूवल इवेंट।",
    },
  },
  {
    name: "Uniswap V2 Swap",
    standard: "AMM V2",
    signature: "Swap(address,uint256,uint256,uint256,uint256,address)",
    topic0: "0xd78ad95fa46c994b6551d0da85fc275fe613ce37657fb8d5e3d130840159d822",
    note: {
      zh: "V2 恒定乘积池成交事件，记录 amount0In / amount1In / amount0Out / amount1Out。",
      en: "Constant-product V2 pair swap log recording exact token input/output deltas.",
      ko: "V2 풀 스왑 로그(입출력 수량 기록).",
      hi: "V2 पूल स्वैप लॉग (सटीक इनपुट/आउटपुट राशि)।",
    },
  },
  {
    name: "Uniswap V3 Swap",
    standard: "AMM V3",
    signature: "Swap(address,address,int256,int256,uint160,uint128,int24)",
    topic0: "0xc42079f94a6350d7e6235f29174924f928cc2ac818eb64fed8004e115fbcca67",
    note: {
      zh: "V3 集中流动性成交事件，包含最新 sqrtPriceX96、liquidity 与 tick。",
      en: "Concentrated-liquidity V3 swap event carrying post-swap sqrtPriceX96 and tick.",
      ko: "V3 집중 유동성 스왑 로그(sqrtPriceX96·tick 포함).",
      hi: "V3 कंसंट्रेटेड लिक्विडिटी स्वैप इवेंट (sqrtPriceX96 और tick)।",
    },
  },
  {
    name: "WETH Deposit / Withdrawal",
    standard: "Wrapped Native",
    signature: "Deposit(address,uint256) / Withdrawal(address,uint256)",
    topic0: "0xe1fffcc4923d04b559f4d29a8bfc6cda04eb5b0d3c460751c2402c5c5cc9109c",
    note: {
      zh: "原生币包装为 ERC-20（Deposit）；解包 Withdrawal topic0 为 0x7fcf532c...5081b65。",
      en: "Native gas token wrap event (Withdrawal topic0: 0x7fcf532c15f0a6db0bd6d0e038bea71d30d808c7d98cb3bf7268a95bf5081b65).",
      ko: "네이티브 코인 래핑 이벤트 (출금 topic0: 0x7fcf532c...5081b65).",
      hi: "नेटिव टोकन रैप इवेंट (Withdrawal topic0: 0x7fcf532c...5081b65)।",
    },
  },
];

interface EvmErrorRow {
  code: string;
  layer: string;
  cause: L4;
  fix: L4;
}

const EVM_ERRORS: EvmErrorRow[] = [
  {
    code: "0x08c379a0",
    layer: "Solidity Error(string)",
    cause: {
      zh: "合约主动触发 require(..., \"reason\") 或 revert(\"...\") 自定义报错。",
      en: "Contract hit an explicit require/revert condition with an ABI-encoded reason string.",
      ko: "컨트랙트의 require/revert 조건 불충족으로 문자열 오류가 반환됨.",
      hi: "कॉन्ट्रैक्ट में require/revert शर्त विफल होने पर कस्टम त्रुटि संदेश।",
    },
    fix: {
      zh: "解码后 4 字节之后的 ABI 字符串查看原因（如滑点不足、余额不足、白名单限制）。",
      en: "Decode ABI string after the 4-byte selector (e.g., slippage, balance, or allowance too low).",
      ko: "4바이트 셀렉터 뒤의 ABI 문자열을 디코딩해 원인을 확인하세요.",
      hi: "4-बाइट सेलेक्टर के बाद ABI स्ट्रिंग डिकोड कर कारण जांचें।",
    },
  },
  {
    code: "0x4e487b71",
    layer: "Solidity Panic(uint256)",
    cause: {
      zh: "底层编译器异常：常见 0x11 算术溢出/下溢、0x12 除以零、0x32 数组越界。",
      en: "Compiler panic: 0x11 arithmetic overflow/underflow, 0x12 div-by-zero, 0x32 out-of-bounds index.",
      ko: "컴파일러 패닉 코드: 0x11 오버플로우, 0x12 0 나눗셈, 0x32 배열 범위 초과.",
      hi: "कंपाइलर पैनिक: 0x11 ओवरफ़्लो, 0x12 शून्य से भाग, 0x32 ऐरे सीमा बाहर।",
    },
    fix: {
      zh: "检查输入精度（18 位 vs 6 位小数）或池子流动性为零的边界情况。",
      en: "Check token decimals (18 vs 6) and zero-liquidity edge cases before sending.",
      ko: "토큰 소수점 자릿수(18 vs 6) 및 0 나누기 입력값을 점검하세요.",
      hi: "टोकन डेसिमल (18 बनाम 6) और शून्य लिक्विडिटी स्थिति की जांच करें।",
    },
  },
  {
    code: "nonce too low",
    layer: "RPC / Mempool",
    cause: {
      zh: "当前交易使用的 nonce 已被更早一笔交易上链消耗（常见于钱包本地缓存滞后）。",
      en: "Transaction nonce was already mined on-chain (often stale local wallet cache).",
      ko: "해당 nonce가 이미 이전 트랜잭션에 사용되어 완료되었습니다.",
      hi: "यह nonce पहले के लेनदेन में पहले ही माइन हो चुका है।",
    },
    fix: {
      zh: "在钱包设置中清理活动/重置 nonce 缓存，或通过 eth_getTransactionCount(\"pending\") 重取。",
      en: "Clear wallet activity/nonce cache or query `eth_getTransactionCount(addr, 'pending')`.",
      ko: "지갑 활동 캐시를 초기화하거나 `pending` nonce를 다시 조회하세요.",
      hi: "वॉलेट nonce कैश रीसेट करें या `pending` nonce दोबारा प्राप्त करें।",
    },
  },
  {
    code: "replacement transaction underpriced",
    layer: "RPC / Mempool",
    cause: {
      zh: "用相同 nonce 加速或取消卡住的交易时，新 Gas 费涨幅未达到节点最低阈值（通常 ≥10%）。",
      en: "Speed-up/cancel tx with same nonce did not bump gas price by at least ~10%.",
      ko: "동일 nonce 교체 거래의 가스비가 기존 대비 최소 10% 이상 높지 않음.",
      hi: "समान nonce वाले रिप्लेसमेंट लेनदेन में गैस कम से कम 10% अधिक नहीं बढ़ाई गई।",
    },
    fix: {
      zh: "将 maxFeePerGas 与 maxPriorityFeePerGas 提高 15%–25% 后重发。",
      en: "Bump both maxFeePerGas and maxPriorityFeePerGas by 15%–25% and rebroadcast.",
      ko: "maxFeePerGas 및 priorityFee를 15~25% 상향해 재전송하세요.",
      hi: "गैस शुल्क 15%–25% बढ़ाकर पुनः भेजें।",
    },
  },
  {
    code: "insufficient funds for gas * price + value",
    layer: "RPC / Execution",
    cause: {
      zh: "地址原生 Gas 币余额不足以覆盖本次转账金额 + 最大预估矿工费。",
      en: "Native gas token balance is below `value + gasLimit * maxFeePerGas`.",
      ko: "네이티브 가스 토큰 잔액이 송금액 + 최대 가스비 합계보다 부족합니다.",
      hi: "नेटिव गैस टोकन बैलेंस ट्रांसफर मूल्य और अधिकतम गैस शुल्क के लिए पर्याप्त नहीं है।",
    },
    fix: {
      zh: "补充对应链原生 Gas 币，或调低单笔转出金额预留足够矿工费。",
      en: "Top up native gas coin or leave gas headroom when transferring max balance.",
      ko: "해당 체인의 네이티브 가스 코인을 보충하거나 전송 금액을 소폭 낮추세요.",
      hi: "नेटिव गैस कॉइन जोड़ें या गैस के लिए पर्याप्त शेष छोड़कर ट्रांसफर करें।",
    },
  },
  {
    code: "-32000 / HTTP 429",
    layer: "JSON-RPC Node",
    cause: {
      zh: "节点限流、请求超时或历史状态被剪枝节点丢弃（missing trie node）。",
      en: "RPC rate limit (429), timeout, or historical state query sent to a non-archive node.",
      ko: "RPC 호출 한도 초과(429) 또는 비아카이브 노드에 과거 상태 조회 요청.",
      hi: "RPC रेट लिमिट (429), टाइमआउट या नॉन-आर्काइव नोड पर पुरानी स्टेट क्वेरी।",
    },
    fix: {
      zh: "加入指数退避重试；Anubis 链默认优先官方主 RPC（rpc.anubispace.org），备用节点兜底。",
      en: "Add exponential backoff and prefer official primary RPCs (e.g., rpc.anubispace.org for Anubis 6714).",
      ko: "지수 백오프를 적용하고 공식 주 RPC(Anubis 6714: rpc.anubispace.org)를 우선 사용하세요.",
      hi: "बैकऑफ़ लागू करें और आधिकारिक प्राइमरी RPC (जैसे rpc.anubispace.org) को प्राथमिकता दें।",
    },
  },
];

export function AlchemyEvmRef({ lang }: { lang: Lang }) {
  const [weiStr, setWeiStr] = useState("1000000000000000000");
  const [gweiStr, setGweiStr] = useState("1000000000");
  const [ethStr, setEthStr] = useState("1");
  const [q, setQ] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [codeSample, setCodeSample] = useState("0xef0100dd8459d25c5a29d7c6a12872b0f6b97d3f1263c3");

  const updateFromWei = (v: string) => {
    setWeiStr(v);
    const bi = decimalToBigInt(v, 0);
    if (bi !== null) {
      setGweiStr(bigIntToDecimal(bi, 9));
      setEthStr(bigIntToDecimal(bi, 18));
    }
  };
  const updateFromGwei = (v: string) => {
    setGweiStr(v);
    const bi = decimalToBigInt(v, 9);
    if (bi !== null) {
      setWeiStr(bi.toString());
      setEthStr(bigIntToDecimal(bi, 18));
    }
  };
  const updateFromEth = (v: string) => {
    setEthStr(v);
    const bi = decimalToBigInt(v, 18);
    if (bi !== null) {
      setWeiStr(bi.toString());
      setGweiStr(bigIntToDecimal(bi, 9));
    }
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // Parse eth_getCode for EIP-7702 prefix 0xef0100
  const cleanCode = codeSample.trim().toLowerCase();
  const isCleanEoa = cleanCode === "0x" || cleanCode === "";
  const is7702 = /^0xef0100[0-9a-f]{40}$/.test(cleanCode);
  const delegateAddr = is7702 ? `0x${cleanCode.slice(8)}` : null;

  const query = q.trim().toLowerCase();
  const filteredEvents = EVM_EVENTS.filter(
    (e) =>
      !query ||
      e.name.toLowerCase().includes(query) ||
      e.signature.toLowerCase().includes(query) ||
      e.topic0.toLowerCase().includes(query) ||
      pick(e.note, lang).toLowerCase().includes(query)
  );
  const filteredErrors = EVM_ERRORS.filter(
    (e) =>
      !query ||
      e.code.toLowerCase().includes(query) ||
      e.layer.toLowerCase().includes(query) ||
      pick(e.cause, lang).toLowerCase().includes(query) ||
      pick(e.fix, lang).toLowerCase().includes(query)
  );

  return (
    <div className="space-y-6">
      {/* 1. Exact BigInt Wei / Gwei / Ether Converter */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
            <Code2 className="h-5 w-5 text-[var(--wk-cobalt)]" />
            {pick(
              {
                zh: "无损 BigInt 单位换算器（Wei / Gwei / Ether）",
                en: "Exact BigInt Unit Converter (Wei / Gwei / Ether)",
                ko: "정밀 BigInt 단위 변환기 (Wei / Gwei / Ether)",
                hi: "सटीक BigInt यूनिट कन्वर्टर (Wei / Gwei / Ether)",
              },
              lang
            )}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {[
              { lbl: "1 Gwei", eth: "0.000000001" },
              { lbl: "0.01 ETH", eth: "0.01" },
              { lbl: "1 ETH", eth: "1" },
              { lbl: "21k Gas @ 15 Gwei", eth: "0.000315" },
            ].map((p) => (
              <button
                key={p.lbl}
                type="button"
                onClick={() => updateFromEth(p.eth)}
                className="font-mono-code cursor-pointer rounded-md border border-[var(--wk-border)] bg-[var(--wk-sidebar)] px-2 py-1 text-[11px] font-semibold text-[var(--wk-ink-muted)] hover:border-[var(--wk-cobalt)] hover:text-[var(--wk-cobalt)]"
              >
                {p.lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            { id: "wei", label: "Wei (10⁰)", value: weiStr, onChange: updateFromWei },
            { id: "gwei", label: "Gwei (10⁹)", value: gweiStr, onChange: updateFromGwei },
            { id: "eth", label: "Ether / Native (10¹⁸)", value: ethStr, onChange: updateFromEth },
          ].map((f) => (
            <div
              key={f.id}
              className="rounded-lg border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-3"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[var(--wk-ink-muted)]">
                <span>{f.label}</span>
                <button
                  type="button"
                  onClick={() => copyText(f.id, f.value)}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-[var(--wk-cobalt)]"
                >
                  {copiedId === f.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedId === f.id ? "OK" : "Copy"}
                </button>
              </div>
              <input
                type="text"
                inputMode="decimal"
                value={f.value}
                onChange={(e) => f.onChange(e.target.value)}
                aria-label={f.label}
                className="font-mono-code mt-1.5 min-h-[40px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2.5 text-xs text-[var(--wk-ink)]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive EIP-7702 eth_getCode Inspector & Anti-Theft Explainer */}
      <section className="rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)]/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[var(--wk-ink)]">
            {pick(
              {
                zh: "EIP-7702 委托标识解析器（eth_getCode 0xef0100 防盗原理）",
                en: "EIP-7702 Delegation Parser (`eth_getCode` 0xef0100 Inspector)",
                ko: "EIP-7702 위임 코드 분석기 (`eth_getCode` 0xef0100)",
                hi: "EIP-7702 डेलिगेशन पार्सर (`eth_getCode` 0xef0100 जांच)",
              },
              lang
            )}
          </h2>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setCodeSample("0x")}
              className="font-mono-code cursor-pointer rounded border border-[var(--wk-border)] bg-white px-2 py-1 text-[11px] font-semibold"
            >
              Sample: Clean EOA (0x)
            </button>
            <button
              type="button"
              onClick={() => setCodeSample("0xef0100dd8459d25c5a29d7c6a12872b0f6b97d3f1263c3")}
              className="font-mono-code cursor-pointer rounded border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-700"
            >
              Sample: 7702 Delegated
            </button>
          </div>
        </div>

        <input
          type="text"
          value={codeSample}
          onChange={(e) => setCodeSample(e.target.value)}
          aria-label="eth_getCode hex output"
          className="font-mono-code mt-3 min-h-[40px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-3 text-xs text-[var(--wk-ink)]"
        />

        <div className="mt-3 rounded-lg border border-[var(--wk-border)] bg-white p-3.5 text-xs">
          {isCleanEoa ? (
            <div className="flex items-start gap-2 text-emerald-800">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {pick(
                  {
                    zh: "干净 EOA（eth_getCode = 0x）：该地址未绑定任何 EIP-7702 委托合约。",
                    en: "Clean EOA (`0x`): No EIP-7702 delegation attached to this address.",
                    ko: "정상 EOA (`0x`): EIP-7702 위임 컨트랙트가 연결되어 있지 않습니다.",
                    hi: "स्वच्छ EOA (`0x`): इस पते पर कोई EIP-7702 डेलिगेशन सक्रिय नहीं है।",
                  },
                  lang
                )}
              </span>
            </div>
          ) : is7702 && delegateAddr ? (
            <div className="space-y-1.5 text-rose-900">
              <div className="flex items-center gap-1.5 font-bold text-rose-700">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                {pick(
                  {
                    zh: "检测到 EIP-7702 激活委托（前缀 0xef0100）！",
                    en: "Active EIP-7702 Delegation Detected (`0xef0100` prefix)!",
                    ko: "EIP-7702 활성 위임 감지 (`0xef0100` 접두사)!",
                    hi: "सक्रिय EIP-7702 डेलिगेशन मिला (`0xef0100` प्रीफ़िक्स)!",
                  },
                  lang
                )}
              </div>
              <div className="font-mono-code break-all rounded bg-rose-50 px-2.5 py-1 text-[11px]">
                Target Delegate Contract: {delegateAddr}
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--wk-ink-muted)]">
                {pick(
                  {
                    zh: "原理：若目标合约并非本人主动使用的白名单合约，攻击者可通过该委托自动截获后续入账 Gas 与代币。救援核心在于使用权威清零工具发送指向 0x0000...0000 的 Type-4 授权以撤销委托。",
                    en: "If this delegate is unrecognized, a sweeper can drain future incoming gas/tokens. Rescue requires broadcasting a Type-4 authorization delegating back to the zero address (0x000...000).",
                    ko: "알 수 없는 위임 컨트랙트라면 입금 자산이 자동 스윕될 수 있습니다. 0x000...000으로 재위임하는 Type-4 거래로 해제해야 합니다.",
                    hi: "यदि यह कॉन्ट्रैक्ट अनजान है तो आने वाले फंड ऑटो-स्वीप हो सकते हैं। रेस्क्यू के लिए 0x000...000 पर Type-4 ऑथराइज़ेशन से इसे हटाना होगा।",
                  },
                  lang
                )}
              </p>
              <a
                href="https://ailgns.dev/?from=lgnswiki#/rescue-check"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-1 font-bold text-[var(--wk-cobalt)] no-underline hover:underline"
              >
                {pick(
                  {
                    zh: "立即前往 ailgns.dev/#/rescue-check 免费检测真实地址",
                    en: "Check Your Live Address on ailgns.dev/#/rescue-check",
                    ko: "ailgns.dev/#/rescue-check에서 실제 주소 무료 점검",
                    hi: "ailgns.dev/#/rescue-check पर अपना लाइव पता जांचें",
                  },
                  lang
                )}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : (
            <div className="text-[var(--wk-ink-muted)]">
              {pick(
                {
                  zh: "普通智能合约字节码或自定义 hex（非 23 字节 EIP-7702 委托格式 0xef0100 + 20字节地址）。",
                  en: "Standard contract bytecode or non-7702 hex (7702 delegation is strictly 23 bytes: `0xef0100` + 20-byte address).",
                  ko: "일반 컨트랙트 바이트코드 또는 비표준 길이(EIP-7702는 0xef0100 + 20바이트).",
                  hi: "सामान्य कॉन्ट्रैक्ट बाइटकोड (EIP-7702 डेलिगेशन ठीक 23 बाइट: 0xef0100 + 20-बाइट पता होता है)।",
                },
                lang
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. Searchable Event Topics & Error Codes */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-bold text-[var(--wk-ink)]">
            {pick(
              {
                zh: "标准事件 Topic0 与常见 RPC / Revert 错误码速查",
                en: "Searchable Event Topic0 Hashes & RPC / Revert Error Codes",
                ko: "표준 이벤트 Topic0 및 RPC·리버트 오류 코드 검색",
                hi: "मानक इवेंट Topic0 और RPC / रिवर्ट त्रुटि कोड खोज",
              },
              lang
            )}
          </h2>
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--wk-ink-subtle)]" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={pick(
                { zh: "搜 Transfer / Permit2 / 0x4e48 / nonce...", en: "Search Transfer, Permit2, 0x4e48, nonce...", ko: "Transfer, Permit2, 0x4e48, nonce...", hi: "Transfer, Permit2, 0x4e48, nonce..." },
                lang
              )}
              className="min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white pl-9 pr-3 text-xs"
            />
          </div>
        </div>

        {/* Event Topics */}
        <h3 className="mt-5 text-xs font-bold uppercase tracking-wide text-[var(--wk-ink-subtle)]">
          {pick({ zh: "标准事件 Topic0 (keccak256)", en: "Canonical Event Topic0 (keccak256)", ko: "표준 이벤트 Topic0", hi: "मानक इवेंट Topic0" }, lang)}
        </h3>
        <div className="mt-2 space-y-2.5">
          {filteredEvents.map((ev) => (
            <div
              key={ev.name}
              className="rounded-lg border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[var(--wk-ink)]">{ev.name}</span>
                  <span className="font-mono-code rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[var(--wk-cobalt)] border border-[var(--wk-border)]">
                    {ev.standard}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(ev.name, ev.topic0)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-[var(--wk-cobalt)] border border-[var(--wk-border)]"
                >
                  {copiedId === ev.name ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedId === ev.name ? "Copied" : "Copy Topic0"}
                </button>
              </div>
              <div className="font-mono-code mt-1 text-[11px] text-[var(--wk-ink-muted)]">
                {ev.signature}
              </div>
              <div className="font-mono-code mt-1 break-all rounded bg-white px-2 py-1 text-[11px] text-[var(--wk-ink)] border border-[var(--wk-border)]">
                {ev.topic0}
              </div>
              <p className="mt-1.5 text-[11px] text-[var(--wk-ink-muted)]">{pick(ev.note, lang)}</p>
            </div>
          ))}
        </div>

        {/* Error Codes */}
        <h3 className="mt-6 text-xs font-bold uppercase tracking-wide text-[var(--wk-ink-subtle)]">
          {pick({ zh: "高频 RPC & Revert 错误码", en: "Common RPC & Solidity Revert Codes", ko: "주요 RPC·Solidity 오류 코드", hi: "प्रमुख RPC और Solidity त्रुटि कोड" }, lang)}
        </h3>
        <div className="mt-2 grid gap-3 md:grid-cols-2">
          {filteredErrors.map((err) => (
            <div
              key={err.code}
              className="rounded-lg border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/40 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono-code text-xs font-bold text-rose-700">{err.code}</code>
                <span className="font-mono-code text-[10px] text-[var(--wk-ink-subtle)]">
                  {err.layer}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--wk-ink)]">{pick(err.cause, lang)}</p>
              <p className="mt-1 text-[11px] text-[var(--wk-cobalt)]">
                <strong>Fix:</strong> {pick(err.fix, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
