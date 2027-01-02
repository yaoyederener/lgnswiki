"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Lock,
  RotateCcw,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  XCircle,
} from "lucide-react";
import type { WikiLabTool } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { withLgnsWikiFrom } from "@/lib/i18n";
import {
  TREASURY_ADDRESS,
  exportJsonDownload,
  verifyTreasuryTxOnAnubis,
} from "@/lib/treasury";

interface QuizQuestion {
  id: string;
  zh: { q: string; opts: string[]; explain: string };
  en: { q: string; opts: string[]; explain: string };
  safeIdx: number;
}

const SCAM_QUIZ: QuizQuestion[] = [
  {
    id: "q_7702",
    safeIdx: 1,
    zh: {
      q: "1. 某「零 Gas 空投领奖站」弹窗要求你签名一条 EIP-7702 委托授权（将钱包指向未知合约 0xdd84...63c3），你会怎么做？",
      opts: [
        "先签了领空投，大不了待会再取消授权",
        "立刻拒绝并关闭页面——未知 EIP-7702 委托可能把地址变成恶意扫币僵尸钱包",
        "先转 10 DAI 进去测试看看会不会到账",
      ],
      explain: "EIP-7702 恶意扫币委托绑定后，后续转入该钱包的 Gas 和代币都会被自动秒扫；绝不签未知 7702 委托。",
    },
    en: {
      q: "1. A 'zero-gas airdrop' site asks you to sign an EIP-7702 delegation pointing your EOA to an unknown contract (0xdd84...63c3). What do you do?",
      opts: [
        "Sign it to claim the airdrop, then revoke later",
        "Reject immediately — unknown EIP-7702 delegates can turn your EOA into an auto-sweeping drainer",
        "Send 10 DAI first to test if the airdrop pays out",
      ],
      explain: "Malicious EIP-7702 sweepers drain any future incoming tokens or gas automatically. Never sign unknown delegations.",
    },
  },
  {
    id: "q_ai_dm",
    safeIdx: 2,
    zh: {
      q: "2. 群里自称「AiLGNS 官方客服」用 AI 克隆头像私聊你，发来「会议高清视频离线下载器.apk」和「修复钱包卡顿网页」，正确做法是？",
      opts: [
        "在安卓手机上安装 APK 试试看能不能播",
        "按对方发来的网页输入助记词同步节点",
        "100% 是木马诈骗！立即拉黑，只通过唯一官网 https://ailgns.dev/ 访问",
      ],
      explain: "2026 年 AI 自动化攻击高频投放带盗币木马的假 APK 与高仿客服私聊。官方从不主动私聊索要助记词，也绝不私发陌生 APK。",
    },
    en: {
      q: "2. An AI-cloned 'official support' account DMs you a 'HD-Meeting-Downloader.apk' and a wallet sync link. What is the safe move?",
      opts: [
        "Install the APK on Android to check the video",
        "Enter your recovery phrase on the sync page",
        "Block immediately — 100% trojan phishing; use only verified https://ailgns.dev/",
      ],
      explain: "AI-scaled phishing campaigns routinely distribute trojan APKs and fake support links. Official tools never DM or request seed phrases.",
    },
  },
  {
    id: "q_domain",
    safeIdx: 0,
    zh: {
      q: "3. 你在搜索引擎或电报群里看到 `ailgns.fun` 宣称「OTC 零手续费且赠送 200% 首单补贴」，应该？",
      opts: [
        "识别为仿冒钓鱼域名并远离，核对唯一主域 https://ailgns.dev/",
        "先连主力钱包授权 1000 DAI 试一单",
        "把链接转发给群友一起薅羊毛",
      ],
      explain: "仿冒域名（如 .fun / 拼写微调）常以高额补贴诱导签 Permit 或恶意 approve，务必核对唯一主域 https://ailgns.dev/。",
    },
    en: {
      q: "3. You see `ailgns.fun` advertising '0% fee + 200% first-order bonus'. How do you respond?",
      opts: [
        "Flag it as a typosquatted phishing domain and stick strictly to https://ailgns.dev/",
        "Connect your main wallet and approve 1,000 DAI to test",
        "Forward it to friends before the promo ends",
      ],
      explain: "Lookalike domains use unrealistic bonuses to bait Permit or unlimited ERC-20 approvals.",
    },
  },
  {
    id: "q_agent_loop",
    safeIdx: 1,
    zh: {
      q: "4. 你运行了一个开源 AI 自动交易 Agent 脚本，配置里要求填主力钱包私钥并开启无限额 `approve(MAX_UINT256)`，风险评估是？",
      opts: [
        "GitHub 星标高就绝对安全，直接填主力私钥",
        "极高危！AI Agent 遇提示注入或循环重试会反复调用无限授权掏空钱包，必须用独立小额热钱包 + 精确限额授权",
        "只要不看网页，脚本放本地就 100% 没风险",
      ],
      explain: "AI Agent 极易受外部网页/新闻提示注入或工具循环影响。永远不要把主力资金私钥交给未隔离的自动脚本。",
    },
    en: {
      q: "4. An open-source AI trading agent asks for your main wallet private key and unlimited `approve(MAX_UINT256)`. How risky is this?",
      opts: [
        "Safe as long as the GitHub repo has high stars",
        "Critical risk! Prompt injection or retry loops can drain unlimited allowances — isolate funds and use exact allowances",
        "100% safe if run locally",
      ],
      explain: "Autonomous agents can be hijacked via untrusted web prompts or loop bugs. Never give an agent unlimited allowance on main funds.",
    },
  },
  {
    id: "q_token_send",
    safeIdx: 2,
    zh: {
      q: "5. 有人告诉你「把 AiLGNS 直接转账到代币合约地址 `0x256e...8cb` 就能自动翻倍返利」，真相是？",
      opts: [
        "链上合约自动分红，赶紧转 10 个试水",
        "先转 1 个，返了再加大仓位",
        "100% 永久丢币！任何 ERC-20 代币转入自身代币合约地址都无法找回",
      ],
      explain: "ERC-20 代币合约本身没有退款功能，直接把代币打到代币合约地址会导致资产永久锁死丢失。",
    },
    en: {
      q: "5. Someone claims sending AiLGNS directly to its token contract (`0x256e...8cb`) triggers an automatic 2x rebate. What happens?",
      opts: [
        "The smart contract doubles your tokens automatically",
        "Test with 1 token first",
        "100% permanent loss — tokens sent directly to an ERC-20 token contract are permanently unrecoverable",
      ],
      explain: "Standard ERC-20 token contracts cannot refund tokens mistakenly transferred to the token contract address itself.",
    },
  },
  {
    id: "q_revoker",
    safeIdx: 0,
    zh: {
      q: "6. 怀疑钱包曾连过陌生 DApp，想在不暴露私钥的前提下检查授权和 EIP-7702 委托状态，最安全的方式是？",
      opts: [
        "打开只读中文账本 https://ailgns.dev/#/scan 输入公开地址体检，确认有风险再在可信钱包内撤销",
        "把 12 位助记词发给电报「免费追币工程师」帮查",
        "卸载钱包 App 就等于自动撤销所有链上授权",
      ],
      explain: "卸载 App 不会撤销链上授权；只读输入公开地址查账本/授权永远不需要交出助记词或私钥。",
    },
    en: {
      q: "6. You suspect your wallet interacted with a shady DApp. What is the safest way to inspect approvals & EIP-7702 status?",
      opts: [
        "Paste your public address into read-only https://ailgns.dev/#/scan first, then revoke only via trusted wallet UI",
        "Share your 12-word seed phrase with a 'recovery engineer' on Telegram",
        "Uninstall the wallet app to auto-revoke on-chain approvals",
      ],
      explain: "Uninstalling an app never revokes on-chain approvals. Always inspect read-only with a public address first.",
    },
  },
];

interface JurisdictionRule {
  id: string;
  zh: string;
  en: string;
  ratePct: number;
  unrealized: boolean;
  noteZh: string;
  noteEn: string;
}

const JURISDICTIONS: JurisdictionRule[] = [
  { id: "nl", zh: "荷兰 (Box 3 未实现税参考)", en: "Netherlands (Unrealized Box 3 Est.)", ratePct: 36, unrealized: true, noteZh: "2026 参议院未实现收益税改口径，未卖出浮盈也需按年计税", noteEn: "2026 Senate unrealized gains framework taxes paper appreciation annually" },
  { id: "in", zh: "印度 (30% VDA + 1% TDS)", en: "India (30% VDA + 1% TDS)", ratePct: 31, unrealized: false, noteZh: "盈利固定 30% VDA 税叠加卖出 1% TDS，且亏损不可跨年抵扣", noteEn: "Flat 30% VDA tax plus 1% TDS on transfers; losses cannot offset gains" },
  { id: "us", zh: "美国 (短期利得参考 28%)", en: "United States (Short-Term Est. 28%)", ratePct: 28, unrealized: false, noteZh: "持有不足 1 年按普通所得税阶梯征税，长期持有税率更低", noteEn: "Short-term holdings taxed at ordinary income brackets; >1yr lower" },
  { id: "kr", zh: "韩国 (参考 22% 超额档)", en: "South Korea (22% Ref. Bracket)", ratePct: 22, unrealized: false, noteZh: "超过免税额部分参考 20% 资本利得 + 2% 地方税模型", noteEn: "20% capital gains + 2% local tax reference model above exemption" },
  { id: "sg", zh: "新加坡 / 中国香港 (0% 个人利得)", en: "Singapore / Hong Kong (0% Cap Gains)", ratePct: 0, unrealized: false, noteZh: "个人长期投资通常无资本利得税，但链上 DEX 卖税仍会直接吞噬本金", noteEn: "0% personal capital gains tax, though on-chain DEX sell taxes still apply" },
];

function downloadWikiCardPng(title: string, badge: string, lines: string[], filename: string) {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 640;
  const ctx = c.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, 1080, 640);
  ctx.fillStyle = "#1D4ED8";
  ctx.fillRect(0, 0, 1080, 18);
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 42, 1016, 566);

  ctx.fillStyle = "#1D4ED8";
  ctx.font = "700 22px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("LGNSWIKI SECURITY & POLICY LAB", 64, 102);

  ctx.fillStyle = "#0F172A";
  ctx.font = "700 38px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(title.slice(0, 38), 64, 160);

  ctx.fillStyle = "#1D4ED8";
  ctx.font = "800 56px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(badge.slice(0, 30), 64, 248);

  ctx.fillStyle = "#334155";
  ctx.font = "500 25px -apple-system, BlinkMacSystemFont, sans-serif";
  lines.slice(0, 5).forEach((ln, i) => {
    ctx.fillText(ln.slice(0, 56), 64, 322 + i * 44);
  });

  ctx.fillStyle = "#64748B";
  ctx.font = "500 20px monospace";
  ctx.fillText("lgnswiki.org/zh/lab/  |  Read-only scanner: ailgns.dev/#/scan", 64, 574);

  const a = document.createElement("a");
  a.download = filename;
  a.href = c.toDataURL("image/png");
  a.click();
}

export function WikiLabWorkbench({ lang, tool }: { lang: Lang; tool: WikiLabTool }) {
  const isZh = lang === "zh";
  const loc = tool.locales[lang];

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // Tax simulator state
  const [jurId, setJurId] = useState<string>("nl");
  const [portfolioUsd, setPortfolioUsd] = useState<number>(20000);
  const [gainPct, setGainPct] = useState<number>(60);
  const [dexSellTaxPct, setDexSellTaxPct] = useState<number>(48);

  // Share & Treasury Pro state
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedTreasury, setCopiedTreasury] = useState(false);
  const [txHash, setTxHash] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [checking, setChecking] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState("");

  useEffect(() => {
    try {
      if (localStorage.getItem(`wk_pro_${tool.slug}`) === "1") setUnlocked(true);
    } catch {
      // ignore
    }
  }, [tool.slug]);

  const quizList = tool.custom_questions?.length
    ? tool.custom_questions
    : SCAM_QUIZ;
  const answeredCount = Object.keys(answers).length;
  const correctCount = quizList.filter((q) => answers[q.id] === q.safeIdx).length;
  const score = Math.round((correctCount / Math.max(1, quizList.length)) * 100);
  const grade =
    score >= 95 ? (isZh ? "S 级 · 硬核防盗专家" : "Grade S · Hardened Defender")
      : score >= 75 ? (isZh ? "A 级 · 防范意识良好" : "Grade A · Strong Hygiene")
      : score >= 50 ? (isZh ? "B 级 · 存在钓鱼盲区" : "Grade B · Moderate Exposure")
      : (isZh ? "高危 · 极易误签盗币" : "HIGH RISK · Vulnerable to Drainers");

  // Tax math
  const jur = JURISDICTIONS.find((j) => j.id === jurId) || JURISDICTIONS[0];
  const paperGain = portfolioUsd * (gainPct / 100);
  const endValue = portfolioUsd + paperGain;
  const estTaxUsd = paperGain * (jur.ratePct / 100);
  const sellForTaxDexLoss = estTaxUsd > 0 ? estTaxUsd * (dexSellTaxPct / (100 - dexSellTaxPct)) : 0;
  const fullExitDexNet = Math.max(0, endValue * (1 - (dexSellTaxPct + 0.3) / 100) - estTaxUsd);
  const fullExitOtcNet = Math.max(0, endValue - estTaxUsd);
  const otcAdvantageUsd = Math.max(0, fullExitOtcNet - fullExitDexNet);

  async function handleVerifyPro() {
    if (!txHash.trim()) return;
    setChecking(true);
    setVerifyMsg("");
    const res = await verifyTreasuryTxOnAnubis(txHash);
    setChecking(false);
    if (res.ok) {
      setUnlocked(true);
      try {
        localStorage.setItem(`wk_pro_${tool.slug}`, "1");
      } catch {
        // ignore
      }
      setVerifyMsg(
        isZh
          ? `✅ 链上核验通过（实收 ${res.amountDai?.toFixed(2)} DAI），已解锁本机 Pro 报告导出！`
          : `✅ Verified on-chain (${res.amountDai?.toFixed(2)} DAI). Pro JSON export unlocked!`
      );
    } else {
      setVerifyMsg(`⚠️ ${res.reason}`);
    }
  }

  return (
    <div className="rounded-xl border border-[var(--wk-border)] bg-white p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wk-border)] pb-4 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--wk-cobalt-bg)] px-2.5 py-0.5 font-semibold text-[var(--wk-cobalt)]">
            {isZh ? "6 大模型联席安全实验室" : "6-Model Council Interactive Lab"}
          </span>
          {tool.council_sponsors.slice(0, 3).map((s) => (
            <span key={s} className="rounded border border-[var(--wk-border)] px-2 py-0.5 text-[var(--wk-ink-muted)]">
              {s}
            </span>
          ))}
        </div>
        <span className="font-mono text-[var(--wk-ink-muted)]">{tool.date}</span>
      </div>

      {/* === TOOL #3: AI SCAM & EIP-7702 IMMUNITY QUIZ === */}
      {(tool.kind === "scam_quiz" || tool.kind === "custom_quiz") && (
        <div className="space-y-5">
          {quizList.map((q) => {
            const ql = isZh ? q.zh : q.en;
            const picked = answers[q.id];
            const isRight = picked === q.safeIdx;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-4"
              >
                <div className="text-sm font-bold text-[var(--wk-ink)]">{ql.q}</div>
                <div className="mt-3 space-y-2">
                  {ql.opts.map((opt, idx) => {
                    const selected = picked === idx;
                    let cls = "border-[var(--wk-border)] bg-white text-[var(--wk-ink)]";
                    if (submitted) {
                      if (idx === q.safeIdx) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                      else if (selected && idx !== q.safeIdx) cls = "border-rose-400 bg-rose-50 text-rose-900";
                    } else if (selected) {
                      cls = "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)] font-semibold";
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          if (!submitted) setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                        }}
                        className={`flex w-full cursor-pointer items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${cls}`}
                      >
                        <span className="mt-0.5 font-mono font-bold">{String.fromCharCode(65 + idx)}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                      isRight ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
                    }`}
                  >
                    {isRight ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{ql.explain}</span>
                  </div>
                )}
              </div>
            );
          })}

          {!submitted ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--wk-ink-muted)]">
                {isZh
                  ? `已答 ${answeredCount} / ${quizList.length} 题（免连钱包）`
                  : `Answered ${answeredCount} / ${quizList.length} (zero wallet needed)`}
              </span>
              <button
                type="button"
                disabled={answeredCount < quizList.length}
                onClick={() => setSubmitted(true)}
                className="wk-btn-primary disabled:opacity-50"
              >
                <ShieldCheck className="h-4 w-4" />
                {isZh ? "立即生成防骗免疫力评分" : "Calculate My Immunity Score"}
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[var(--wk-cobalt)]">
                    {isZh ? "你的 2026 Web3 & AI 防骗免疫力得分" : "Your 2026 Web3 & AI Immunity Score"}
                  </div>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="font-mono text-4xl font-extrabold text-[var(--wk-ink)]">
                      {score} / 100
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[var(--wk-cobalt)]">
                      {grade}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                  className="wk-btn-ghost text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {isZh ? "重新测试" : "Retake Quiz"}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    downloadWikiCardPng(
                      loc.shortName,
                      `SCORE: ${score} / 100`,
                      [
                        `Rating: ${grade}`,
                        `Passed: ${correctCount} / ${quizList.length} AI & EIP-7702 attack simulations`,
                        "Covered: EIP-7702 Sweepers, AI Trojan APK, Lookalike Domains, Agent Loops",
                        "Zero wallet connected. Test yours free at lgnswiki.org",
                      ],
                      "lgnswiki-immunity-score.png"
                    )
                  }
                  className="wk-btn-primary text-xs"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {isZh ? "下载晒分防骗卡片 PNG" : "Download Score Card PNG"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard
                      ?.writeText(
                        `🛡️ 我刚测了 2026 AI 诈骗与 EIP-7702 防盗币免疫力测试，得分 ${score}/100（${grade}）！免连钱包 10 秒自测：https://lgnswiki.org/${lang}/lab/${tool.slug}/`
                      )
                      .catch(() => {});
                    setCopiedShare(true);
                    setTimeout(() => setCopiedShare(false), 1800);
                  }}
                  className="wk-btn-ghost text-xs"
                >
                  {copiedShare ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedShare ? (isZh ? "已复制战绩" : "Copied") : (isZh ? "复制分享文案" : "Copy Share Text")}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* === TOOL #4: GLOBAL CRYPTO TAX & EXIT SIMULATOR === */}
      {tool.kind === "tax_sim" && (
        <div className="grid gap-7 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <ShieldAlert className="mr-1.5 inline h-4 w-4" />
              {isZh
                ? "教育数学模拟器，不构成税务或法律建议。"
                : "Educational math simulator only — not tax or legal advice."}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[var(--wk-ink)]">
                {isZh ? "选择 2026 参考税制辖区" : "Select 2026 Reference Jurisdiction"}
              </label>
              <div className="space-y-1.5">
                {JURISDICTIONS.map((j) => (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => setJurId(j.id)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs ${
                      jurId === j.id
                        ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt-bg)] font-bold text-[var(--wk-cobalt)]"
                        : "border-[var(--wk-border)] bg-white text-[var(--wk-ink)]"
                    }`}
                  >
                    <span>{isZh ? j.zh : j.en}</span>
                    <span className="font-mono">{j.ratePct}%</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span>{isZh ? "初始持仓本金 (USD)" : "Initial Portfolio (USD)"}</span>
                <span className="font-mono">${portfolioUsd.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={1000}
                max={250000}
                step={1000}
                value={portfolioUsd}
                onChange={(e) => setPortfolioUsd(Number(e.target.value))}
                className="w-full accent-[var(--wk-cobalt)]"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span>{isZh ? "年度账面涨幅" : "Annual Paper Gain"}</span>
                <span className="font-mono text-emerald-700">+{gainPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={300}
                step={5}
                value={gainPct}
                onChange={(e) => setGainPct(Number(e.target.value))}
                className="w-full accent-[var(--wk-cobalt)]"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-bold">
                <span>{isZh ? "若走高卖税 DEX 抛售（如 LGNS）" : "High-Tax DEX Exit Assumption"}</span>
                <span className="font-mono text-rose-600">{dexSellTaxPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                step={1}
                value={dexSellTaxPct}
                onChange={(e) => setDexSellTaxPct(Number(e.target.value))}
                className="w-full accent-rose-600"
              />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
                <div className="text-[11px] font-semibold text-rose-700">
                  {jur.unrealized
                    ? isZh ? "未卖出即需缴税（未实现税）" : "Annual Tax Due (Unrealized)"
                    : isZh ? "卖出预估法定税负" : "Est. Statutory Tax"}
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-rose-700">
                  ${Math.round(estTaxUsd).toLocaleString()}
                </div>
                <div className="mt-1 text-[11px] text-rose-600">{isZh ? jur.noteZh : jur.noteEn}</div>
              </div>
              <div className="rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-4">
                <div className="text-[11px] font-semibold text-[var(--wk-cobalt)]">
                  {isZh ? "改走 OTC 0% 挂单比 DEX 多留" : "OTC 0% Maker Advantage vs DEX"}
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[var(--wk-cobalt)]">
                  +${Math.round(otcAdvantageUsd).toLocaleString()}
                </div>
                <div className="mt-1 text-[11px] text-[var(--wk-ink-muted)]">
                  {isZh
                    ? `DEX 卖币缴税额外摩擦 ≈ $${Math.round(sellForTaxDexLoss).toLocaleString()}`
                    : `Extra DEX friction to fund tax ≈ $${Math.round(sellForTaxDexLoss).toLocaleString()}`}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--wk-border)] p-4 text-xs">
              <div className="flex justify-between py-2">
                <span className="text-[var(--wk-ink-muted)]">{isZh ? "账面总价值（本金 + 浮盈）" : "Gross Value (Principal + Gain)"}</span>
                <span className="font-mono font-bold">${Math.round(endValue).toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--wk-border)] py-2">
                <span className="text-[var(--wk-ink-muted)]">{isZh ? "走 DEX 高卖税 + 税后净到手" : "Net After High-Tax DEX + Tax"}</span>
                <span className="font-mono font-bold text-rose-600">${Math.round(fullExitDexNet).toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--wk-border)] py-2">
                <span className="text-[var(--wk-ink-muted)]">{isZh ? "走非托管 OTC 0% 挂单 + 税后净到手" : "Net After 0% Maker OTC + Tax"}</span>
                <span className="font-mono font-bold text-emerald-700">${Math.round(fullExitOtcNet).toLocaleString()}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                downloadWikiCardPng(
                  loc.shortName,
                  `OTC SAVES +$${Math.round(otcAdvantageUsd).toLocaleString()}`,
                  [
                    `Jurisdiction: ${jur.en} (${jur.ratePct}%)`,
                    `Gross Portfolio: $${Math.round(endValue).toLocaleString()} (+${gainPct}%)`,
                    `Est. Tax: $${Math.round(estTaxUsd).toLocaleString()}`,
                    `DEX Net: $${Math.round(fullExitDexNet).toLocaleString()} vs OTC Net: $${Math.round(fullExitOtcNet).toLocaleString()}`,
                  ],
                  "lgnswiki-tax-impact-card.png"
                )
              }
              className="wk-btn-primary text-xs"
            >
              <Share2 className="h-3.5 w-3.5" />
              {isZh ? "下载税务冲击对比卡 PNG" : "Download Tax Comparison Card PNG"}
            </button>
          </div>
        </div>
      )}

      {/* === SINGLE CONTEXTUAL CTA (Anti-Doorway Compliant) === */}
      <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-4 sm:flex-row sm:items-center">
        <p className="max-w-2xl text-xs leading-relaxed text-[var(--wk-ink-muted)]">{loc.ctaNote}</p>
        <a
          href={withLgnsWikiFrom(tool.cta_url)}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="wk-btn-primary shrink-0 text-xs"
        >
          {loc.ctaLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* === NON-CUSTODIAL DIRECT-TO-TREASURY PRO UNLOCK === */}
      <div className="mt-5 rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold text-[var(--wk-ink)]">
            {unlocked ? <Unlock className="h-4 w-4 text-emerald-600" /> : <Lock className="h-4 w-4 text-[var(--wk-ink-muted)]" />}
            <span>
              {isZh
                ? `Pro 团队审计报告 JSON 导出 / 零私钥打赏（${tool.pro_dai || 1} DAI · Anubis 6714）`
                : `Pro JSON Report Export / Direct Sponsor (${tool.pro_dai || 1} DAI · Anubis 6714)`}
            </span>
          </div>
          {unlocked && (
            <button
              type="button"
              onClick={() =>
                exportJsonDownload(`lgnswiki-${tool.slug}-report.json`, {
                  site: "lgnswiki.org",
                  tool: tool.slug,
                  exportedAtUtc: new Date().toISOString(),
                  treasury: TREASURY_ADDRESS,
                  quizScore: tool.kind !== "tax_sim" ? { score, grade, correctCount, total: quizList.length } : undefined,
                  taxModel: tool.kind === "tax_sim" ? { jurisdiction: jur.id, portfolioUsd, gainPct, estTaxUsd, fullExitDexNet, fullExitOtcNet, otcAdvantageUsd } : undefined,
                })
              }
              className="wk-btn-primary text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              {isZh ? "导出 Pro JSON 报告" : "Export Pro JSON"}
            </button>
          )}
        </div>
        {!unlocked && (
          <div className="mt-3 space-y-2.5 text-[var(--wk-ink-muted)]">
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--wk-border)] bg-white px-3 py-2 font-mono text-[11px] text-[var(--wk-ink)]">
              <span className="break-all">{TREASURY_ADDRESS}</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(TREASURY_ADDRESS).catch(() => {});
                  setCopiedTreasury(true);
                  setTimeout(() => setCopiedTreasury(false), 1600);
                }}
                className="ml-auto inline-flex items-center gap-1 rounded border border-[var(--wk-border)] px-2 py-1 text-[11px] font-semibold"
              >
                {copiedTreasury ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                {copiedTreasury ? (isZh ? "已复制" : "Copied") : (isZh ? "复制收款地址" : "Copy Treasury")}
              </button>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={txHash}
                onChange={(e) => setTxHash(e.target.value)}
                placeholder={isZh ? "粘贴 Anubis 6714 交易哈希 0x..." : "Paste Anubis 6714 tx hash 0x..."}
                className="min-h-[38px] flex-1 rounded-lg border border-[var(--wk-border)] bg-white px-3 font-mono text-xs text-[var(--wk-ink)]"
              />
              <button
                type="button"
                disabled={checking || !txHash.trim()}
                onClick={handleVerifyPro}
                className="wk-btn-primary min-h-[38px] text-xs disabled:opacity-50"
              >
                {checking ? (isZh ? "RPC 核验中…" : "Verifying…") : (isZh ? "链上哈希验签解锁" : "Verify & Unlock")}
              </button>
            </div>
            {verifyMsg && <p className="font-semibold text-[var(--wk-ink)]">{verifyMsg}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
