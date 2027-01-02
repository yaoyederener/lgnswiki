"use client";

import { useState } from "react";
import { Activity, AlertTriangle, Layers, Radio, Search, ShieldCheck } from "lucide-react";
import type { Lang } from "@/lib/i18n";

type L4 = Record<Lang, string>;
function pick(map: L4, lang: Lang): string {
  return map[lang] || map.en;
}

/* ============================================================================
 * PRODUCT 4: The Block Benchmark — 16 Core Crypto KPIs + DEX/CEX Ratio Lab
 * ============================================================================ */

type MetricCat = "liquidity" | "valuation" | "cycle" | "structure";

interface CryptoMetric {
  id: string;
  code: string;
  cat: MetricCat;
  name: L4;
  formula: string;
  meaning: L4;
  usage: L4;
}

const SIXTEEN_METRICS: CryptoMetric[] = [
  {
    id: "tvl",
    code: "TVL",
    cat: "liquidity",
    name: { zh: "总锁仓量 (TVL)", en: "Total Value Locked (TVL)", ko: "총 예치 자산 (TVL)", hi: "टोटल वैल्यू लॉक्ड (TVL)" },
    formula: "Σ (Deposited Assets × Spot Price)",
    meaning: {
      zh: "协议智能合约中当前锁定的抵押品与流动性总美元价值。",
      en: "Aggregate USD value of assets locked inside a protocol's smart contracts.",
      ko: "프로토콜 스마트 컨트랙트에 예치된 자산의 총 달러 가치.",
      hi: "किसी प्रोटोकॉल के स्मार्ट कॉन्ट्रैक्ट में लॉक कुल संपत्ति का USD मूल्य।",
    },
    usage: {
      zh: "实战必剔除循环借贷与再质押重复计算，搭配稳定币净锁仓观察。",
      en: "Strip double-counted restaking/recursive borrowing and pair with stablecoin depth.",
      ko: "중복 리스테이킹·순환 대출을 제외하고 스테이블코인 순유입과 함께 보세요.",
      hi: "रीस्टेकिंग की दोहरी गिनती हटाएं और स्टेबलकॉइन गहराई के साथ तुलना करें।",
    },
  },
  {
    id: "fdv",
    code: "FDV",
    cat: "valuation",
    name: { zh: "完全稀释估值 (FDV)", en: "Fully Diluted Valuation (FDV)", ko: "완전 희석 시가총액 (FDV)", hi: "फुली डाइल्यूटेड वैल्यूएशन (FDV)" },
    formula: "Spot Price × Max / Total Supply",
    meaning: {
      zh: "假设所有未解锁及未来可发行代币全部流通时的理论总市值。",
      en: "Theoretical market cap if 100% of total/max token supply were circulating today.",
      ko: "모든 미유통 물량이 전부 유통된다고 가정한 이론상 시가총액.",
      hi: "यदि 100% अधिकतम टोकन सप्लाई अभी सर्कुलेट हो तो उसका सैद्धांतिक मूल्य।",
    },
    usage: {
      zh: "高 FDV 低流通项目即使单价便宜，未来解锁抛压依然沉重。",
      en: "Low unit price with huge FDV signals heavy future unlock overhang.",
      ko: "단가가 낮아 보여도 FDV가 과도하면 향후 언락 매도 압력이 큽니다.",
      hi: "अत्यधिक FDV भविष्य में बड़े अनलॉक सेलिंग प्रेशर का संकेत देता है।",
    },
  },
  {
    id: "mcap",
    code: "MCap",
    cat: "valuation",
    name: { zh: "流通市值 (Market Cap)", en: "Circulating Market Cap", ko: "유통 시가총액 (MCap)", hi: "सर्कुलेटिंग मार्केट कैप (MCap)" },
    formula: "Spot Price × Circulating Supply",
    meaning: {
      zh: "当前二级市场可自由流通筹码的总价值，衡量短期盘子大小。",
      en: "Value of tokens actively circulating in public markets today.",
      ko: "현재 시장에서 실제 거래 가능한 유통 물량의 총 가치.",
      hi: "बाज़ार में वर्तमान में उपलब्ध सर्कुलेटिंग टोकन का कुल मूल्य।",
    },
    usage: {
      zh: "务必核对是否把团队锁仓、国库或黑洞销毁地址误算入流通量。",
      en: "Verify that treasury wallets and burned addresses are excluded from circulating supply.",
      ko: "국고 지갑·소각 주소가 유통량에 잘못 포함되지 않았는지 확인하세요.",
      hi: "सुनिश्चित करें कि ट्रेज़री और बर्न किए गए टोकन सर्कुलेटिंग सप्लाई से बाहर हों।",
    },
  },
  {
    id: "mcap-fdv",
    code: "MCap/FDV",
    cat: "valuation",
    name: { zh: "流通比率 (Float Ratio)", en: "MCap / FDV Float Ratio", ko: "유통 비율 (MCap/FDV)", hi: "MCap / FDV फ्लोट अनुपात" },
    formula: "Circulating MCap ÷ FDV",
    meaning: {
      zh: "反映代币已解锁筹码占比，比率越接近 100%，潜在稀释抛压越低。",
      en: "Percentage of total supply already unlocked; closer to 100% means less dilution overhang.",
      ko: "총공급 대비 유통 비중으로 100%에 가까울수록 희석 리스크가 낮습니다.",
      hi: "अनलॉक हो चुकी सप्लाई का प्रतिशत; 100% के करीब होना कम डाइल्यूशन दर्शाता है।",
    },
    usage: {
      zh: "低于 20% 属于高稀释预警区，必须精查解锁时间表与受益方归属。",
      en: "Below 20% requires strict inspection of VC/team vesting cliffs.",
      ko: "20% 미만이면 VC·팀 언락 일정을 반드시 정밀 확인해야 합니다.",
      hi: "20% से कम होने पर टीम व निवेशक अनलॉक शेड्यूल की गहन जांच करें।",
    },
  },
  {
    id: "realized-cap",
    code: "Realized Cap",
    cat: "cycle",
    name: { zh: "已实现市值 (Realized Cap)", en: "Realized Cap", ko: "실현 시가총액 (Realized Cap)", hi: "रियलाइज़्ड कैप (Realized Cap)" },
    formula: "Σ (UTXO / Coin × Price at Last On-Chain Move)",
    meaning: {
      zh: "按每枚代币最后一次链上移动时的市场价格加总，近似全网真实资金沉淀成本。",
      en: "Values every coin at the price when it last moved on-chain—approximating aggregate cost basis.",
      ko: "각 코인이 마지막으로 온체인 이동했을 때의 가격을 합산한 전체 매입 단가 기저.",
      hi: "हर कॉइन के अंतिम ऑन-चेन मूवमेंट के मूल्य पर आधारित बाज़ार की वास्तविक लागत।",
    },
    usage: {
      zh: "当市价跌近或低于 Realized Cap 时，全市场浮盈出清，常对应历史深度底部区。",
      en: "Spot trading near or below Realized Cap historically coincides with deep cycle capitulation.",
      ko: "시가가 실현 시가총액 부근까지 하락하면 역사적 침체 바닥 구간에 근접하는 경향이 있습니다.",
      hi: "रियलाइज़्ड कैप के आसपास स्पॉट कीमत अक्सर गहरे बाज़ार तल का संकेत देती है।",
    },
  },
  {
    id: "mvrv",
    code: "MVRV",
    cat: "cycle",
    name: { zh: "MVRV 比率", en: "MVRV Ratio", ko: "MVRV 비율", hi: "MVRV अनुपात" },
    formula: "Market Cap ÷ Realized Cap",
    meaning: {
      zh: "衡量全市场持币人平均未实现盈亏倍数的经典周期指标。",
      en: "Measures aggregate unrealized profit multiple across all on-chain holders.",
      ko: "전체 보유자의 평균 미실현 수익 배수를 나타내는 사이클 과열·침체 지표.",
      hi: "सभी ऑन-चेन होल्डर्स के औसत अप्राप्त लाभ गुणज को मापता है।",
    },
    usage: {
      zh: "MVRV < 1 表示全市场平均亏损；> 3.0 通常进入牛市高估派发警戒区。",
      en: "MVRV < 1 indicates average underwater holders; > 3.0 flags overheated distribution zones.",
      ko: "1 미만은 평균 손실권, 3.0 초과는 과열 차익 실현 경계 구간으로 해석합니다.",
      hi: "MVRV < 1 औसत नुकसान और > 3.0 अत्यधिक गर्म बाज़ार क्षेत्र को दर्शाता है।",
    },
  },
  {
    id: "dex-cex",
    code: "DEX/CEX",
    cat: "structure",
    name: { zh: "DEX / CEX 现货成交占比", en: "DEX / CEX Spot Volume Ratio", ko: "DEX / CEX 현물 거래 비중", hi: "DEX / CEX स्पॉट वॉल्यूम अनुपात" },
    formula: "DEX Spot Vol ÷ CEX Spot Vol × 100%",
    meaning: {
      zh: "衡量链上自托管交易相对中心化交易所的渗透速度与结构性替代趋势。",
      en: "Tracks structural migration of spot trading from centralized exchanges to on-chain DEXs.",
      ko: "중앙화 거래소 대비 탈중앙화 온체인 거래로의 구조적 이동 속도를 측정합니다.",
      hi: "केंद्रीकृत एक्सचेंज से ऑन-चेन DEX की ओर ट्रेडिंग के बदलाव की दर मापता है।",
    },
    usage: {
      zh: "持续走高往往伴随低 Gas 链普及、聚合路由成熟与链上土狗/长尾资产爆发。",
      en: "Sustained uptrends reflect maturing DEX aggregators, low-fee chains, and on-chain price discovery.",
      ko: "비중이 꾸준히 상승하면 저수수료 체인과 애그리게이터 중심의 온체인 거래가 확산 중임을 뜻합니다.",
      hi: "बढ़ता अनुपात कम-गैस चेन और सेल्फ-कस्टडी DEX अपनाने में वृद्धि को दर्शाता है।",
    },
  },
  {
    id: "stablecoin-supply",
    code: "Stables",
    cat: "liquidity",
    name: { zh: "稳定币总供应量", en: "Stablecoin Total Supply", ko: "스테이블코인 총 공급량", hi: "स्टेबलकॉइन कुल सप्लाई" },
    formula: "Σ (USDT + USDC + DAI + Regulated Stables)",
    meaning: {
      zh: "加密生态内的“链上干粉（美元流动性）”总额，决定市场承接天花板。",
      en: "Total on-chain dollar dry powder available to buy crypto assets and fuel DeFi credit.",
      ko: "크립토 생태계 내부에 유입된 달러 유동성(대기 자금) 총량.",
      hi: "क्रिप्टो बाज़ार में उपलब्ध कुल ऑन-चेन डॉलर लिक्विडिटी।",
    },
    usage: {
      zh: "稳定币净增发是真金白银入场的先行信号；持续净赎回则意味着流动性退潮。",
      en: "Sustained net minting precedes risk-on expansion; net redemptions warn of liquidity contraction.",
      ko: "순발행 증가 시 신규 자금 유입 신호이며, 순상환 지속 시 유동성 축소 경고입니다.",
      hi: "शुद्ध मिंटिंग नए पूंजी प्रवाह का संकेत है; लगातार रिडेम्प्शन लिक्विडिटी घटने की चेतावनी है।",
    },
  },
  {
    id: "fees-revenue",
    code: "Fees / Rev",
    cat: "valuation",
    name: { zh: "协议总费用 vs 真实收入", en: "Protocol Fees vs. Real Revenue", ko: "총 수수료 vs 프로토콜 순수익", hi: "प्रोटोकॉल शुल्क बनाम राजस्व" },
    formula: "Revenue = Total Fees − Supply-Side Payouts",
    meaning: {
      zh: "总费用含分给 LP/验证者的部分；真实收入才是沉淀给协议国库或持币人的净额。",
      en: "Total fees include LP/validator shares; revenue is the net slice retained by treasury or holders.",
      ko: "총 수수료에서 LP·검증자 몫을 제외하고 프로토콜 국고나 홀더에게 귀속되는 순수익.",
      hi: "LP/वैलिडेटर का हिस्सा घटाने के बाद प्रोटोकॉल या होल्डर्स के पास बचने वाला शुद्ध राजस्व।",
    },
    usage: {
      zh: "高 Fees 零 Revenue 的协议未必能反哺代币，必须看价值捕获开关是否开启。",
      en: "High fees with zero revenue capture rarely accrue to token holders without a fee switch.",
      ko: "총 수수료가 높아도 토큰 가치 귀속 구조가 없으면 가격 방어력이 약할 수 있습니다.",
      hi: "उच्च शुल्क होने पर भी यदि वैल्यू कैप्चर नहीं है तो टोकन होल्डर्स को सीधा लाभ नहीं मिलता।",
    },
  },
  {
    id: "pf-ps",
    code: "P/F & P/S",
    cat: "valuation",
    name: { zh: "市费率 (P/F) 与市销率 (P/S)", en: "Price-to-Fees (P/F) & P/S Ratio", ko: "P/F 및 P/S 밸류에이션 배수", hi: "P/F और P/S अनुपात" },
    formula: "FDV ÷ Annualized Fees (or Revenue)",
    meaning: {
      zh: "类似传统股市市销率，衡量市场愿意为协议每 1 美元年化收入支付多少倍估值。",
      en: "Analogous to equity P/S multiples—shows how many dollars of valuation buy $1 of annualized revenue.",
      ko: "연환산 수수료·매출 1달러당 시장이 부여한 밸류에이션 배수.",
      hi: "प्रोटोकॉल के $1 वार्षिक राजस्व के लिए बाज़ार कितना मूल्यांकन दे रहा है।",
    },
    usage: {
      zh: "同类赛道（如 DEX 对比 DEX）横向比值最有效，警惕牛市短期爆量造成的低倍数假象。",
      en: "Compare peers within the same sector and smooth fees over 90–180 days to avoid spike bias.",
      ko: "동종 섹터끼리 비교하되 단기 급등 착시를 막기 위해 90일 평균 매출로 계산하세요.",
      hi: "समान सेक्टर के प्रोजेक्ट्स की तुलना करें और 90-दिन के औसत शुल्क का उपयोग करें।",
    },
  },
  {
    id: "tvl-mcap",
    code: "MCap/TVL",
    cat: "valuation",
    name: { zh: "市值与锁仓比 (MCap/TVL)", en: "MCap / TVL Ratio", ko: "시가총액 대비 TVL (MCap/TVL)", hi: "MCap / TVL अनुपात" },
    formula: "Circulating MCap ÷ Protocol TVL",
    meaning: {
      zh: "对比 DeFi 协议代币市值与所托管资金规模的相对溢价程度。",
      en: "Compares a DeFi token's valuation against the total capital secured inside the protocol.",
      ko: "DeFi 토큰 시가총액과 프로토콜 예치 자산 규모의 상대 비율.",
      hi: "DeFi टोकन के मार्केट कैप और प्रोटोकॉल में लॉक कुल पूंजी का अनुपात।",
    },
    usage: {
      zh: "仅适用于借贷/DEX 等资金沉淀型 DeFi，不可用于预言机或公链基础层。",
      en: "Useful for lending and DEX protocols; not applicable to oracles or pure infrastructure.",
      ko: "대출·DEX 비교에 유효하며 오라클이나 인프라 코인에는 부적합합니다.",
      hi: "केवल लेंडिंग और DEX प्रोटोकॉल के लिए उपयुक्त, ऑरेकल या इंफ्रा के लिए नहीं।",
    },
  },
  {
    id: "vol-tvl",
    code: "Vol/TVL",
    cat: "structure",
    name: { zh: "资金周转效率 (Volume / TVL)", en: "Capital Efficiency (Volume / TVL)", ko: "자본 효율성 (거래량/TVL)", hi: "पूंजी दक्षता (Volume / TVL)" },
    formula: "24h DEX Volume ÷ Pool TVL",
    meaning: {
      zh: "每 1 美元锁仓资金每天能撬动多少美元真实交易量。",
      en: "How many dollars of daily swap volume each $1 of pooled liquidity generates.",
      ko: "예치된 유동성 1달러당 하루에 창출되는 실제 거래량 배수.",
      hi: "पूल में लॉक प्रति $1 लिक्विडिटी द्वारा उत्पन्न दैनिक ट्रेडिंग वॉल्यूम।",
    },
    usage: {
      zh: "高 TVL 低周转代表“死水挖矿盘”；高周转池能为 LP 产生更丰厚的真实手续费。",
      en: "High TVL with near-zero turnover signals mercenary yield farming; high turnover generates organic LP yield.",
      ko: "TVL만 크고 회전율이 낮으면 단순 보상용 예치일 가능성이 높습니다.",
      hi: "कम टर्नओवर वाला बड़ा TVL निष्क्रिय पूंजी दर्शाता है; उच्च टर्नओवर बेहतर LP शुल्क देता है।",
    },
  },
  {
    id: "active-addr",
    code: "DAA",
    cat: "structure",
    name: { zh: "日活地址与留存率 (DAA)", en: "Daily Active Addresses & Retention", ko: "일간 활성 주소 (DAA)", hi: "दैनिक सक्रिय पते (DAA)" },
    formula: "Unique Signing Addresses / 24h",
    meaning: {
      zh: "过去 24 小时发起或参与链上交互的独立地址数。",
      en: "Count of distinct addresses initiating or participating in on-chain transactions over 24h.",
      ko: "24시간 동안 온체인 트랜잭션에 참여한 고유 주소 수.",
      hi: "पिछले 24 घंटों में लेनदेन करने वाले अद्वितीय पतों की संख्या।",
    },
    usage: {
      zh: "警惕空投撸毛脚本制造的虚假日活，需结合「付费 Gas 总额」与「30 日留存率」交叉验证。",
      en: "Sybil airdrop bots inflate raw DAA; validate with gas fees paid and 30-day cohort retention.",
      ko: "에어드랍 봇이 주소를 부풀릴 수 있으므로 총 가스 지불액과 30일 유지율을 함께 보세요.",
      hi: "बॉट्स DAA को बढ़ा सकते हैं; इसलिए भुगतान की गई गैस और 30-दिन के रिटेंशन के साथ जांचें।",
    },
  },
  {
    id: "netflow",
    code: "Netflow",
    cat: "cycle",
    name: { zh: "交易所净流入 / 净流出", en: "Exchange Netflow", ko: "거래소 순유입·순유출 (Netflow)", hi: "एक्सचेंज नेटफ़्लो" },
    formula: "Exchange Inflow − Exchange Outflow",
    meaning: {
      zh: "追踪筹码是从链上流向交易所准备抛售，还是提回自托管钱包长期囤币。",
      en: "Tracks whether coins move onto exchanges (sell intent) or out to self-custody (accumulation).",
      ko: "코인이 매도 대기를 위해 거래소로 들어가는지, 장기 보관을 위해 출금되는지 추적합니다.",
      hi: "दिखाता है कि कॉइन बेचने के लिए एक्सचेंज में जा रहे हैं या दीर्घकालिक होल्डिंग के लिए बाहर।",
    },
    usage: {
      zh: "需剔除交易所内部冷热钱包整理转账，避免把内部归集误判为巨鲸砸盘。",
      en: "Filter out internal exchange hot-to-cold wallet shuffles to avoid false whale-dump alerts.",
      ko: "거래소 내부 콜드월렛 이동을 제외해야 거짓 매도 경보를 피할 수 있습니다.",
      hi: "एक्सचेंज के आंतरिक वॉलेट ट्रांसफर को फ़िल्टर करें ताकि गलत अलर्ट से बचा जा सके।",
    },
  },
  {
    id: "oi-funding",
    code: "OI & Funding",
    cat: "cycle",
    name: { zh: "未平仓合约与资金费率", en: "Open Interest & Funding Rate", ko: "미결제약정(OI) 및 펀딩비", hi: "ओपन इंटरेस्ट और फंडिंग रेट" },
    formula: "OI = Active Perp Contracts; Funding = Perp − Spot",
    meaning: {
      zh: "反映永续合约杠杆拥挤度；极端正费率代表多头过度拥挤，反之亦然。",
      en: "Gauges perpetual futures leverage crowding; extreme positive funding signals crowded longs.",
      ko: "무기한 선물 레버리지 과밀도를 나타내며 극단적 양(+)의 펀딩비는 롱 과열을 뜻합니다.",
      hi: "पर्पेचुअल फ्यूचर्स में लीवरेज की भीड़ और लॉन्ग/शॉर्ट असंतुलन को दर्शाता है।",
    },
    usage: {
      zh: "OI 创历史新高 + 资金费率飙升往往酝酿剧烈双向插针清算。",
      en: "Record OI paired with spiking funding often precedes violent liquidation cascades.",
      ko: "OI 급증과 높은 펀딩비가 겹치면 급격한 청산 변동성이 발생하기 쉽습니다.",
      hi: "उच्च OI और तेज़ फंडिंग रेट अक्सर बड़े लिक्विडेशन झटकों का पूर्वसंकेत होते हैं।",
    },
  },
  {
    id: "pol",
    code: "POL",
    cat: "liquidity",
    name: { zh: "协议自有流动性 (POL)", en: "Protocol-Owned Liquidity (POL)", ko: "프로토콜 소유 유동성 (POL)", hi: "प्रोटोकॉल-ओन्ड लिक्विडिटी (POL)" },
    formula: "Treasury-Owned LP Value ÷ Total Pool TVL",
    meaning: {
      zh: "由协议国库直接持有、永不随意撤池的底层流动性占比。",
      en: "Share of pool liquidity permanently owned by the protocol treasury rather than rented LPs.",
      ko: "외부 단기 LP가 아닌 프로토콜 국고가 영구 소유한 유동성 비율.",
      hi: "ट्रेज़री द्वारा स्थायी रूप से स्वामित्व वाली पूल लिक्विडिटी का हिस्सा।",
    },
    usage: {
      zh: "高 POL 协议在熊市流动性枯竭期仍能维持稳定深度与持续手续费回流。",
      en: "High POL keeps market depth resilient during bear markets and compounds swap fees for the treasury.",
      ko: "POL 비중이 높으면 하락장에서도 유동성 이탈 없이 깊이와 수수료 수익을 방어할 수 있습니다.",
      hi: "उच्च POL मंदी के बाजार में भी स्थिर गहराई और निरंतर शुल्क आय बनाए रखता है।",
    },
  },
];

export function TheBlockMetrics({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<"all" | MetricCat>("all");
  const [q, setQ] = useState("");
  const [dexVol, setDexVol] = useState(14.5); // $B
  const [cexVol, setCexVol] = useState(68.0); // $B
  const [mcap, setMcap] = useState(120); // $M
  const [fdv, setFdv] = useState(400); // $M
  const [tvl, setTvl] = useState(180); // $M

  const dexShare = cexVol > 0 ? (dexVol / cexVol) * 100 : 0;
  const dexTotalShare = dexVol + cexVol > 0 ? (dexVol / (dexVol + cexVol)) * 100 : 0;
  const floatRatio = fdv > 0 ? Math.min(100, (mcap / fdv) * 100) : 0;
  const mcapTvl = tvl > 0 ? mcap / tvl : 0;

  const catLabels: Record<"all" | MetricCat, L4> = {
    all: { zh: "全部 16 指标", en: "All 16 KPIs", ko: "전체 16개", hi: "सभी 16 KPI" },
    liquidity: { zh: "流动性与锁仓", en: "Liquidity", ko: "유동성", hi: "लिक्विडिटी" },
    valuation: { zh: "估值与收入", en: "Valuation", ko: "밸류에이션", hi: "वैल्यूएशन" },
    cycle: { zh: "周期顶底", en: "Cycle", ko: "사이클", hi: "मार्केट साइकिल" },
    structure: { zh: "市场结构", en: "Market Structure", ko: "시장 구조", hi: "बाज़ार संरचना" },
  };

  const query = q.trim().toLowerCase();
  const visible = SIXTEEN_METRICS.filter((m) => {
    if (cat !== "all" && m.cat !== cat) return false;
    if (!query) return true;
    return (
      m.code.toLowerCase().includes(query) ||
      pick(m.name, lang).toLowerCase().includes(query) ||
      pick(m.meaning, lang).toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-7">
      {/* Interactive DEX/CEX Penetration & Valuation Analyzer */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
          <Activity className="h-5 w-5 text-[var(--wk-cobalt)]" />
          {pick(
            {
              zh: "DEX / CEX 渗透率与估值健康度拆解器",
              en: "DEX / CEX Penetration & Valuation Overhang Analyzer",
              ko: "DEX / CEX 침투율 및 밸류에이션 분석기",
              hi: "DEX / CEX अनुपात और वैल्यूएशन विश्लेषक",
            },
            lang
          )}
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-semibold text-[var(--wk-ink-muted)]">
                {pick({ zh: "DEX 24h 成交 ($B)", en: "DEX 24h Vol ($B)", ko: "DEX 24h ($B)", hi: "DEX 24h ($B)" }, lang)}
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={dexVol}
                  onChange={(e) => setDexVol(Math.max(0, Number(e.target.value) || 0))}
                  className="font-mono-code mt-1 min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2.5 text-sm text-[var(--wk-ink)]"
                />
              </label>
              <label className="text-xs font-semibold text-[var(--wk-ink-muted)]">
                {pick({ zh: "CEX 24h 成交 ($B)", en: "CEX 24h Vol ($B)", ko: "CEX 24h ($B)", hi: "CEX 24h ($B)" }, lang)}
                <input
                  type="number"
                  min={0.1}
                  step={1}
                  value={cexVol}
                  onChange={(e) => setCexVol(Math.max(0.1, Number(e.target.value) || 0.1))}
                  className="font-mono-code mt-1 min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2.5 text-sm text-[var(--wk-ink)]"
                />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label className="text-[11px] font-semibold text-[var(--wk-ink-muted)]">
                MCap ($M)
                <input
                  type="number"
                  min={1}
                  value={mcap}
                  onChange={(e) => setMcap(Math.max(1, Number(e.target.value) || 1))}
                  className="font-mono-code mt-1 min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2 text-xs text-[var(--wk-ink)]"
                />
              </label>
              <label className="text-[11px] font-semibold text-[var(--wk-ink-muted)]">
                FDV ($M)
                <input
                  type="number"
                  min={1}
                  value={fdv}
                  onChange={(e) => setFdv(Math.max(1, Number(e.target.value) || 1))}
                  className="font-mono-code mt-1 min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2 text-xs text-[var(--wk-ink)]"
                />
              </label>
              <label className="text-[11px] font-semibold text-[var(--wk-ink-muted)]">
                TVL ($M)
                <input
                  type="number"
                  min={1}
                  value={tvl}
                  onChange={(e) => setTvl(Math.max(1, Number(e.target.value) || 1))}
                  className="font-mono-code mt-1 min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-2 text-xs text-[var(--wk-ink)]"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)]/50 p-4">
            <div className="rounded-lg bg-white p-3 border border-[var(--wk-border)]">
              <div className="text-[11px] text-[var(--wk-ink-muted)]">DEX / CEX Ratio</div>
              <div className="font-mono-code mt-1 text-2xl font-extrabold text-[var(--wk-cobalt)]">
                {dexShare.toFixed(1)}%
              </div>
              <div className="text-[11px] text-[var(--wk-ink-subtle)]">
                {dexTotalShare.toFixed(1)}% of total spot
              </div>
            </div>
            <div className="rounded-lg bg-white p-3 border border-[var(--wk-border)]">
              <div className="text-[11px] text-[var(--wk-ink-muted)]">MCap / FDV Float</div>
              <div
                className={`font-mono-code mt-1 text-2xl font-extrabold ${
                  floatRatio < 20 ? "text-rose-600" : "text-emerald-700"
                }`}
              >
                {floatRatio.toFixed(1)}%
              </div>
              <div className="text-[11px] text-[var(--wk-ink-subtle)]">
                {floatRatio < 20
                  ? pick({ zh: "高稀释预警", en: "High dilution risk", ko: "희석 주의", hi: "उच्च डाइल्यूशन" }, lang)
                  : pick({ zh: "流通相对健康", en: "Healthier float", ko: "양호한 유통률", hi: "संतुलित फ्लोट" }, lang)}
              </div>
            </div>
            <div className="col-span-2 rounded-lg bg-white p-3 border border-[var(--wk-border)]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--wk-ink-muted)]">MCap / TVL</span>
                <span className="font-mono-code font-bold text-[var(--wk-ink)]">
                  {mcapTvl.toFixed(2)}x
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[var(--wk-ink-muted)]">
                {mcapTvl <= 1
                  ? pick(
                      {
                        zh: "MCap ≤ TVL：锁仓规模大于流通市值，需进一步核对锁仓是否真实非重复计算。",
                        en: "MCap ≤ TVL: Capital locked exceeds market cap—verify that TVL isn't double-counted.",
                        ko: "MCap ≤ TVL: 예치 자산이 시가총액보다 큽니다. TVL 중복 집계 여부를 확인하세요.",
                        hi: "MCap ≤ TVL: लॉक पूंजी मार्केट कैप से अधिक है—दोहरी गिनती की जांच करें।",
                      },
                      lang
                    )
                  : pick(
                      {
                        zh: "MCap > TVL：市场给予成长或叙事溢价，建议结合真实协议年化收入 (P/S) 复核。",
                        en: "MCap > TVL: Market prices in growth premium—cross-check with annualized P/S revenue.",
                        ko: "MCap > TVL: 성장 프리미엄이 반영되어 있으므로 연환산 P/S 매출 지표와 교차 검증하세요.",
                        hi: "MCap > TVL: बाज़ार विकास प्रीमियम दे रहा है—वार्षिक P/S राजस्व से पुष्टि करें।",
                      },
                      lang
                    )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 16 Metrics Filterable Dictionary */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(["all", "liquidity", "valuation", "cycle", "structure"] as const).map((c) => (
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
                { zh: "搜索 TVL / MVRV / POL...", en: "Search TVL, MVRV, POL...", ko: "TVL, MVRV, POL 검색...", hi: "TVL, MVRV, POL खोजें..." },
                lang
              )}
              className="min-h-[36px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white pl-9 pr-3 text-xs"
            />
          </div>
        </div>

        <div className="mt-4 grid gap-3.5 md:grid-cols-2">
          {visible.map((m) => (
            <div
              key={m.id}
              className="rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/40 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[var(--wk-ink)]">{pick(m.name, lang)}</h3>
                <span className="font-mono-code rounded bg-[var(--wk-cobalt-bg)] px-2 py-0.5 text-[11px] font-bold text-[var(--wk-cobalt)]">
                  {m.code}
                </span>
              </div>
              <div className="font-mono-code mt-1.5 rounded bg-white px-2.5 py-1 text-[11px] text-[var(--wk-ink-muted)] border border-[var(--wk-border)]">
                {m.formula}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--wk-ink)]">{pick(m.meaning, lang)}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--wk-cobalt)]">
                {pick(m.usage, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * PRODUCT 5: L2BEAT Benchmark — Stage 0 / 1 / 2 Security & Bridge Risk Matrix
 * ============================================================================ */

type StageKey = "stage2" | "stage1" | "stage0" | "l1" | "bridge";

interface NetworkModel {
  id: string;
  stage: StageKey;
  badge: string;
  name: L4;
  sequencerRisk: L4;
  escapeHatch: L4;
  proofSystem: L4;
  bridgeCustody: L4;
  riskLevel: "low" | "medium" | "high";
}

const NETWORK_MODELS: NetworkModel[] = [
  {
    id: "rollup-s2",
    stage: "stage2",
    badge: "Stage 2",
    name: {
      zh: "Stage 2 成熟去中心化 Rollup（如 Fuel/DeGate 类标准）",
      en: "Stage 2 Mature Decentralized Rollup",
      ko: "Stage 2 완전 탈중앙 롤업 표준",
      hi: "Stage 2 परिपक्व विकेंद्रीकृत रोलअप",
    },
    sequencerRisk: {
      zh: "低：即使排序器停机或审查，用户可直接通过 L1 强制打包退出。",
      en: "Low: Even if the sequencer halts or censors, users self-sequence exits on L1.",
      ko: "낮음: 시퀀서 중단·검열 시 L1 강제 포함으로 직접 탈출 가능.",
      hi: "कम: सीक्वेंसर बंद होने पर भी उपयोगकर्ता L1 से सीधे निकासी कर सकते हैं।",
    },
    escapeHatch: {
      zh: "完备：合约升级强制 ≥30 天退出窗口，安全委员会仅限修复真实链上漏洞。",
      en: "Full: ≥30-day upgrade exit window; Security Council restricted strictly to provable bugs.",
      ko: "완비: 업그레이드 시 최소 30일 탈출 유예 기간 및 보안위 권한 엄격 제한.",
      hi: "पूर्ण: अपग्रेड पर न्यूनतम 30-दिन निकासी विंडो और सीमित सुरक्षा परिषद।",
    },
    proofSystem: {
      zh: "无许可防欺诈或零知识有效性证明，任何人均可提交挑战或证明。",
      en: "Permissionless fraud or ZK validity proofs open to any external challenger.",
      ko: "누구나 챌린지 가능한 무허가 사기 증명 또는 ZK 유효성 증명.",
      hi: "किसी भी बाहरी सत्यापनकर्ता के लिए खुले फ्रॉड या ZK वैलिडिटी प्रूफ़।",
    },
    bridgeCustody: {
      zh: "规范桥直接由 L1 证明合约验证状态根，无外部多签托管。",
      en: "Canonical bridge verified directly by L1 proof contracts—zero external multisig custody.",
      ko: "L1 증명 컨트랙트가 직접 상태 루트를 검증하는 공식 브리지.",
      hi: "L1 प्रूफ़ कॉन्ट्रैक्ट द्वारा सीधे सत्यापित कैनोनिकल ब्रिज।",
    },
    riskLevel: "low",
  },
  {
    id: "rollup-s1",
    stage: "stage1",
    badge: "Stage 1",
    name: {
      zh: "Stage 1 主流以太坊 Rollup（如 Arbitrum / OP Mainnet 范式）",
      en: "Stage 1 Mainstream Rollup (Arbitrum / OP Archetype)",
      ko: "Stage 1 주류 롤업 (Arbitrum / OP 기준)",
      hi: "Stage 1 प्रमुख रोलअप (Arbitrum / OP मॉडल)",
    },
    sequencerRisk: {
      zh: "中低：通常为单一排序器提速，但提供 L1 延迟强制队列兜底。",
      en: "Low-Medium: Single fast sequencer backed by an L1 delayed forced-inclusion inbox.",
      ko: "중하: 단일 고속 시퀀서 운영 + L1 지연 강제 포함 대기열 보유.",
      hi: "मध्यम-कम: तेज़ सिंगल सीक्वेंसर, लेकिन L1 फोर्स्ड-इनक्लूजन बैकअप उपलब्ध।",
    },
    escapeHatch: {
      zh: "具备 L1 强制交易入口，但安全委员会仍保留 ≥75% 门槛紧急干预权。",
      en: "L1 forced inclusion active; ≥75% Security Council with external members can intervene.",
      ko: "L1 강제 탈출은 가능하나 외부 위원 포함 75% 이상 보안위 비상 권한 존재.",
      hi: "L1 फोर्स्ड एग्जिट सक्रिय; 75%+ सुरक्षा परिषद के पास आपातकालीन अधिकार।",
    },
    proofSystem: {
      zh: "已上线可运行的防欺诈 / ZK 有效性证明，部分挑战名单仍存白名单过渡。",
      en: "Live fraud/validity proof system active; some challengers may remain permissioned.",
      ko: "작동 중인 사기/ZK 증명 탑재, 일부 챌린저 화이트리스트 과도기 존재.",
      hi: "सक्रिय फ्रॉड/ZK प्रूफ़ सिस्टम, कुछ चैलेंजर अनुमति-आधारित हो सकते हैं।",
    },
    bridgeCustody: {
      zh: "以太坊规范桥托管，升级受时间锁与外部安全委员会共同制约。",
      en: "Canonical L1 escrow bridge constrained by timelock + independent Security Council.",
      ko: "타임락과 외부 보안위원회가 통제하는 L1 공식 에스크로 브리지.",
      hi: "टाइमलॉक और स्वतंत्र सुरक्षा परिषद द्वारा नियंत्रित कैनोनिकल ब्रिज।",
    },
    riskLevel: "medium",
  },
  {
    id: "rollup-s0",
    stage: "stage0",
    badge: "Stage 0",
    name: {
      zh: "Stage 0 辅助轮期 L2（早期新链 / 中心化多签主导）",
      en: "Stage 0 Training-Wheels Rollup",
      ko: "Stage 0 초기 보조바퀴 롤업",
      hi: "Stage 0 प्रारंभिक रोलअप",
    },
    sequencerRisk: {
      zh: "高：中心化排序器可临时审查或停机，缺乏无许可强制打包机制。",
      en: "High: Centralized operator can halt or censor without permissionless forced exits.",
      ko: "높음: 중앙 운영자가 검열·중단 가능하며 무허가 강제 탈출이 미비함.",
      hi: "उच्च: केंद्रीकृत ऑपरेटर सेंसर या रोक सकता है; बिना अनुमति निकासी सीमित।",
    },
    escapeHatch: {
      zh: "无真正无信任逃生舱；紧急升级可无延迟执行。",
      en: "No trustless escape hatch; operator multisig can upgrade contracts with minimal delay.",
      ko: "신뢰 없는 강제 탈출 부재; 운영자 멀티시그가 즉시 업그레이드 가능.",
      hi: "कोई ट्रस्टलेस एस्केप हैच नहीं; ऑपरेटर मल्टीसिग तुरंत अपग्रेड कर सकता है।",
    },
    proofSystem: {
      zh: "尚未启用完整链上证明，或证明仅作影子监测而不强制拒绝错误状态。",
      en: "No enforced on-chain proof yet, or proofs run shadow-only without state enforcement.",
      ko: "온체인 강제 증명이 미도입되었거나 모니터링 용도로만 가동.",
      hi: "कोई अनिवार्य ऑन-चेन प्रूफ़ नहीं, केवल ऑपरेटर दावे पर निर्भरता।",
    },
    bridgeCustody: {
      zh: "高风险：规范桥实质等价于项目方多签托管钱包。",
      en: "High risk: Canonical bridge effectively acts like a project-controlled multisig.",
      ko: "높은 위험: 공식 브리지가 사실상 운영자 멀티시그 수탁과 유사함.",
      hi: "उच्च जोखिम: ब्रिज व्यवहारतः प्रोजेक्ट मल्टीसिग कस्टडी जैसा है।",
    },
    riskLevel: "high",
  },
  {
    id: "anubis-l1",
    stage: "l1",
    badge: "L1 · 6714",
    name: {
      zh: "独立 EVM 公链模型（以 Anubis Chain ID 6714 为例）",
      en: "Independent EVM L1 Model (e.g., Anubis Chain ID 6714)",
      ko: "독립 EVM L1 체인 모델 (Anubis 체인 ID 6714 예시)",
      hi: "स्वतंत्र EVM L1 मॉडल (Anubis Chain ID 6714)",
    },
    sequencerRisk: {
      zh: "独立共识出块（不依赖以太坊 L1 排序器）；重点核验官方主 RPC（rpc.anubispace.org）同步稳定性。",
      en: "Native validator block production (no L1 sequencer dependency); monitor official primary RPC liveness.",
      ko: "자체 검증인 합의 블록 생성; 공식 RPC(rpc.anubispace.org) 동기화 안정성을 점검합니다.",
      hi: "स्वतंत्र वैलिडेटर ब्लॉक उत्पादन; आधिकारिक RPC स्थिरता की निगरानी आवश्यक।",
    },
    escapeHatch: {
      zh: "L1 原生账本无“L2→L1 逃生舱”概念；用户资产安全取决于私钥自托管与合约不可篡改性。",
      en: "L1 chains do not inherit Ethereum escape hatches; safety depends on self-custody and immutable contracts.",
      ko: "독립 L1은 이더리움 탈출구 대신 자체 합의와 컨트랙트 불변성·자가 수탁에 의존합니다.",
      hi: "L1 में एस्केप हैच के बजाय सेल्फ-कस्टडी और अपरिवर्तनीय स्मार्ट कॉन्ट्रैक्ट सुरक्षा आधार हैं।",
    },
    proofSystem: {
      zh: "由 L1 验证人共识直接达成最终性；用户可通过 ailgns.dev/#/scan 实时核验区块与合约源码。",
      en: "Finality secured directly by L1 validator consensus; inspect blocks & bytecode live at ailgns.dev/#/scan.",
      ko: "L1 검증인 합의로 직접 확정되며 ailgns.dev/#/scan에서 블록과 컨트랙트를 검증합니다.",
      hi: "L1 वैलिडेटर सहमति से फाइनलिटी; ailgns.dev/#/scan पर लाइव सत्यापन करें।",
    },
    bridgeCustody: {
      zh: "跨链进出 Anubis 须严格区分原生资产与外部桥接资产，只使用经过核验的官方跨链通道。",
      en: "Distinguish native assets from externally bridged tokens and use only verified bridge routes.",
      ko: "네이티브 자산과 외부 브리지 자산을 구분하고 검증된 공식 브리지 경로만 사용하세요.",
      hi: "नेटिव और ब्रिज्ड टोकन में अंतर करें और केवल सत्यापित ब्रिज रूट का उपयोग करें।",
    },
    riskLevel: "medium",
  },
  {
    id: "ext-bridge",
    stage: "bridge",
    badge: "3rd-Party Bridge",
    name: {
      zh: "第三方外部多签 / 锁仓铸造跨链桥",
      en: "External Multisig / Lock-and-Mint Bridge",
      ko: "제3자 외부 멀티시그·락앤민트 브리지",
      hi: "थर्ड-पार्टी मल्टीसिग / लॉक-एंड-मिंट ब्रिज",
    },
    sequencerRisk: {
      zh: "高：依赖外部中继与验证人集合，若发生停机跨链资金将长期滞留。",
      en: "High: Relies on external relayers/signers; outages trap cross-chain transfers in limbo.",
      ko: "높음: 외부 릴레이어 장애 시 크로스체인 자금이 장기간 묶일 수 있습니다.",
      hi: "उच्च: बाहरी रिलेयर बंद होने पर क्रॉस-चेन फंड अटक सकते हैं।",
    },
    escapeHatch: {
      zh: "无：目标链映射币（Wrapped Token）完全依赖源链锁仓金库不被盗。",
      en: "None: Wrapped tokens on the destination chain become unbacked if the source vault is drained.",
      ko: "없음: 원본 금고가 해킹되면 대상 체인의 래핑 토큰 가치가 즉시 붕괴됩니다.",
      hi: "कोई नहीं: स्रोत वॉल्ट हैक होने पर गंतव्य चेन के रैप्ड टोकन बेकार हो सकते हैं।",
    },
    proofSystem: {
      zh: "多数为 m-of-n 外部多签而非密码学轻客户端证明，历史失窃案高发区。",
      en: "Typically m-of-n external signatures rather than cryptographic light-client proofs—prime hack target.",
      ko: "암호학적 검증 대신 m-of-n 외부 서명에 의존해 대형 해킹 사고가 빈번합니다.",
      hi: "क्रिप्टोग्राफिक प्रूफ़ के बजाय m-of-n बाहरी हस्ताक्षर—ऐतिहासिक रूप से सबसे अधिक हैक लक्ष्य।",
    },
    bridgeCustody: {
      zh: "极高风险：绝不在非规范跨链桥上长期大额持有映射资产。",
      en: "Critical custody risk: Never park large long-term balances in unverified third-party wrapped assets.",
      ko: "매우 높음: 비공식 제3자 래핑 자산으로 대규모 자산을 장기 보관하지 마세요.",
      hi: "अत्यधिक जोखिम: असत्यापित थर्ड-पार्टी रैप्ड एसेट्स में बड़ी राशि लंबे समय तक न रखें।",
    },
    riskLevel: "high",
  },
];

export function L2BeatStages({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<"all" | StageKey>("all");
  const [focusDim, setFocusDim] = useState<"all" | "sequencer" | "escape" | "proof" | "bridge">("all");

  const filterLabels: Record<"all" | StageKey, L4> = {
    all: { zh: "全部架构 (5)", en: "All Models (5)", ko: "전체 (5)", hi: "सभी मॉडल (5)" },
    stage2: { zh: "Stage 2", en: "Stage 2", ko: "Stage 2", hi: "Stage 2" },
    stage1: { zh: "Stage 1", en: "Stage 1", ko: "Stage 1", hi: "Stage 1" },
    stage0: { zh: "Stage 0", en: "Stage 0", ko: "Stage 0", hi: "Stage 0" },
    l1: { zh: "独立 L1 (6714)", en: "L1 (Anubis 6714)", ko: "독립 L1 (6714)", hi: "L1 (6714)" },
    bridge: { zh: "跨链桥风险", en: "Bridge Custody", ko: "브리지 리스크", hi: "ब्रिज कस्टडी" },
  };

  const dimLabels: Record<"all" | "sequencer" | "escape" | "proof" | "bridge", L4> = {
    all: { zh: "全部 4 维风险", en: "All 4 Dimensions", ko: "4대 리스크 전체", hi: "सभी 4 आयाम" },
    sequencer: { zh: "排序器风险", en: "Sequencer Risk", ko: "시퀀서 리스크", hi: "सीक्वेंसर जोखिम" },
    escape: { zh: "逃生舱退出", en: "Escape Hatch", ko: "강제 탈출", hi: "एस्केप हैच" },
    proof: { zh: "欺诈/ZK证明", en: "Proof System", ko: "증명 시스템", hi: "प्रूफ़ सिस्टम" },
    bridge: { zh: "跨链桥托管", en: "Bridge Custody", ko: "브리지 수탁", hi: "ब्रिज कस्टडी" },
  };

  const rows = NETWORK_MODELS.filter((n) => filter === "all" || n.stage === filter);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
          <Layers className="h-5 w-5 text-[var(--wk-cobalt)]" />
          {pick(
            {
              zh: "Stage 0 / 1 / 2 去中心化安全阶段与桥托管对照矩阵",
              en: "Stage 0 / 1 / 2 Decentralization & Bridge Custody Matrix",
              ko: "Stage 0·1·2 탈중앙화 보안 단계 및 브리지 리스크 매트릭스",
              hi: "Stage 0 / 1 / 2 विकेंद्रीकरण और ब्रिज कस्टडी मैट्रिक्स",
            },
            lang
          )}
        </h2>

        {/* Stage filter */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(["all", "stage2", "stage1", "stage0", "l1", "bridge"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`min-h-[36px] cursor-pointer rounded-lg border px-3 text-xs font-semibold ${
                filter === k
                  ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt)] text-white"
                  : "border-[var(--wk-border)] bg-[var(--wk-sidebar)] text-[var(--wk-ink-muted)] hover:border-[var(--wk-cobalt)]"
              }`}
            >
              {pick(filterLabels[k], lang)}
            </button>
          ))}
        </div>

        {/* Dimension highlight filter */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[var(--wk-ink-subtle)]">
            {pick({ zh: "聚焦维度：", en: "Focus:", ko: "집중 항목:", hi: "फ़ोकस:" }, lang)}
          </span>
          {(["all", "sequencer", "escape", "proof", "bridge"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setFocusDim(d)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                focusDim === d
                  ? "bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)] border border-[var(--wk-cobalt-border)]"
                  : "bg-white text-[var(--wk-ink-muted)] border border-[var(--wk-border)]"
              }`}
            >
              {pick(dimLabels[d], lang)}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {rows.map((item) => {
            const riskCls =
              item.riskLevel === "low"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : item.riskLevel === "medium"
                  ? "bg-amber-50 text-amber-800 border-amber-200"
                  : "bg-rose-50 text-rose-800 border-rose-200";
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/40 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--wk-ink)]">{pick(item.name, lang)}</h3>
                  <span className={`font-mono-code rounded-full border px-2.5 py-0.5 text-xs font-bold ${riskCls}`}>
                    {item.badge}
                  </span>
                </div>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {(focusDim === "all" || focusDim === "sequencer") && (
                    <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3">
                      <div className="text-[11px] font-bold text-[var(--wk-cobalt)]">
                        {pick(dimLabels.sequencer, lang)}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                        {pick(item.sequencerRisk, lang)}
                      </p>
                    </div>
                  )}
                  {(focusDim === "all" || focusDim === "escape") && (
                    <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3">
                      <div className="text-[11px] font-bold text-[var(--wk-cobalt)]">
                        {pick(dimLabels.escape, lang)}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                        {pick(item.escapeHatch, lang)}
                      </p>
                    </div>
                  )}
                  {(focusDim === "all" || focusDim === "proof") && (
                    <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3">
                      <div className="text-[11px] font-bold text-[var(--wk-cobalt)]">
                        {pick(dimLabels.proof, lang)}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                        {pick(item.proofSystem, lang)}
                      </p>
                    </div>
                  )}
                  {(focusDim === "all" || focusDim === "bridge") && (
                    <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3">
                      <div className="text-[11px] font-bold text-[var(--wk-cobalt)]">
                        {pick(dimLabels.bridge, lang)}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                        {pick(item.bridgeCustody, lang)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * PRODUCT 6: CryptoPanic Benchmark — News Signal Taxonomy & Sentiment Simulator
 * ============================================================================ */

type EventKind = "macro" | "unlock" | "burn" | "listing" | "hack";

interface SignalEvent {
  kind: EventKind;
  bias: "bullish" | "bearish" | "mixed";
  label: L4;
  shortTerm: L4;
  midTerm: L4;
  trap: L4;
  discipline: L4;
}

const SIGNAL_EVENTS: SignalEvent[] = [
  {
    kind: "macro",
    bias: "mixed",
    label: { zh: "宏观降息 / CPI 流动性转向", en: "Macro Rate Cut / CPI Print", ko: "거시 금리 인하·CPI 발표", hi: "मैक्रो दर कटौती / CPI" },
    shortTerm: {
      zh: "公布前 15 分钟双向剧烈插针清洗高低倍杠杆，波动常达 3%–8%。",
      en: "Violent two-way wicks within 15 minutes of release frequently liquidate both sides (3%–8% swings).",
      ko: "발표 전후 15분간 양방향 급등락(3~8%)으로 레버리지 청산이 빈번합니다.",
      hi: "घोषणा के 15 मिनट के भीतर दोनों तरफ 3%–8% उतार-चढ़ाव लीवरेज पोजीशन साफ करता है।",
    },
    midTerm: {
      zh: "若伴随“软着陆 + 美元流动性扩张”偏向中期利好；若因经济衰退被动降息则先跌后涨。",
      en: "Constructive mid-term if paired with soft-landing liquidity growth; recessionary emergency cuts initially dump.",
      ko: "연착륙+유동성 확대 시 중기 호재, 경기침체성 긴급 인하는 초기 하락 후 반등 패턴.",
      hi: "सॉफ्ट-लैंडिंग लिक्विडिटी बढ़ने पर मध्यम अवधि में सकारात्मक; मंदी के डर में पहले गिरावट।",
    },
    trap: {
      zh: "公布瞬间盲目追多/追空高倍合约，极易被 5 分钟反向针打损。",
      en: "Chasing the first 1-minute candle with high leverage right into a liquidity sweep.",
      ko: "발표 직후 1분봉을 고배율 추격 매수하다 반대 스윕에 손절되는 패턴.",
      hi: "पहले 1-मिनट कैंडल के पीछे उच्च लीवरेज से भागना सबसे बड़ा जाल है।",
    },
    discipline: {
      zh: "纪律：数据公布前后 30 分钟降杠杆观望，等 4H 收线确认资金流与美债收益率方向。",
      en: "Discipline: Flatten high leverage 30 min around prints; wait for 4H close confirmation.",
      ko: "규율: 발표 전후 30분은 레버리지를 줄이고 4시간봉 마감 방향을 확인하세요.",
      hi: "अनुशासन: घोषणा के 30 मिनट आसपास लीवरेज कम रखें और 4H क्लोज़ की प्रतीक्षा करें।",
    },
  },
  {
    kind: "unlock",
    bias: "bearish",
    label: { zh: "大额代币悬崖解锁 (Token Unlock)", en: "Large Cliff Token Unlock", ko: "대규모 토큰 절벽 언락", hi: "बड़ा क्लिफ़ टोकन अनलॉक" },
    shortTerm: {
      zh: "往往在解锁日前 7–14 天即提前下跌计价；解锁当日反因空头回补出现短暂反抽。",
      en: "Typically front-run 7–14 days prior to unlock; unlock day itself can short-squeeze briefly.",
      ko: "언락 7~14일 전 선반영 하락이 많고, 당일에는 숏 커버링으로 일시 반등하기도 합니다.",
      hi: "अनलॉक से 7–14 दिन पहले ही गिरावट शुरू हो जाती है; अनलॉक के दिन शॉर्ट-स्क्वीज़ संभव है।",
    },
    midTerm: {
      zh: "若单次解锁占流通盘 >5% 且归属早期低成本 VC，中期往往持续压制反弹高度。",
      en: "Unlocks >5% of circulating float held by low-cost VCs cap rallies for weeks.",
      ko: "유통량의 5% 이상이 초기 저가 물량이면 수 주간 반등 상단을 압박합니다.",
      hi: "सर्कुलेटिंग सप्लाई का >5% अनलॉक कई हफ्तों तक रैली को दबा सकता है।",
    },
    trap: {
      zh: "看到解锁当日没暴跌就重仓抄底，忽略做市商分批缓慢派发的真实抛压。",
      en: "Assuming unlock pressure is over on Day 1 while market makers distribute steadily over 30 days.",
      ko: "언락 당일 급락이 없다고 안심하다 30일간 이어지는 분할 매도에 물리는 경우.",
      hi: "पहले दिन गिरावट न देखकर खरीदना, जबकि वितरण अगले 30 दिनों तक चलता है।",
    },
    discipline: {
      zh: "纪律：重仓前先查解锁占流通比与解锁对象（生态激励 vs 投资人），优先等抛压充分消化。",
      en: "Discipline: Audit unlock % of float and recipient wallet behavior before sizing up.",
      ko: "규율: 유통량 대비 언락 비율과 수령 주체(VC·팀·생태계)를 반드시 확인하세요.",
      hi: "अनुशासन: अनलॉक का प्रतिशत और प्राप्तकर्ता श्रेणी जांचकर ही पोजीशन लें।",
    },
  },
  {
    kind: "burn",
    bias: "bullish",
    label: { zh: "销毁 / 协议收入回购 (Burn & Buyback)", en: "Token Burn & Revenue Buyback", ko: "토큰 소각 및 수익 바이백", hi: "टोकन बर्न और बायबैक" },
    shortTerm: {
      zh: "公告瞬间情绪迅速拉升；但若只是销毁从未流通的团队预留池，市场常在 24h 内证伪回落。",
      en: "Headline sparks rapid sentiment lift; burning uncirculated team allocations usually fades within 24h.",
      ko: "공시 직후 상승하지만 미유통 물량 단순 소각은 24시간 내 되돌림이 잦습니다.",
      hi: "घोषणा पर तुरंत उत्साह आता है, पर अनसर्कुलेटेड टोकन बर्न का असर 24 घंटे में फीका पड़ता है।",
    },
    midTerm: {
      zh: "只有由持续真实协议收入驱动的二级市场回购销毁，才能长期收紧筹码供给。",
      en: "Only recurring open-market buybacks funded by real fee revenue tighten supply sustainably.",
      ko: "지속적인 실질 수수료 수익으로 시장에서 매입·소각할 때만 장기적 희소성이 강화됩니다.",
      hi: "केवल वास्तविक प्रोटोकॉल राजस्व से होने वाला नियमित बायबैक-बर्न ही दीर्घकालिक असर देता है।",
    },
    trap: {
      zh: "把“未流通储备销毁”当成真实买盘去追高。",
      en: "Mistaking a marketing burn of uncirculated supply for real market buying pressure.",
      ko: "유통되지 않던 물량의 마케팅성 소각을 실제 매수세로 오해해 추격 매수하는 실수.",
      hi: "मार्केटिंग बर्न को वास्तविक बाज़ार खरीद समझकर ऊंचे भाव पर खरीदना।",
    },
    discipline: {
      zh: "纪律：先在区块浏览器核验黑洞销毁哈希（0x000...dEaD）与资金来源是否来自真实收入。",
      en: "Discipline: Verify the burn TxHash on-chain and confirm whether supply came from real market buybacks.",
      ko: "규율: 블록 탐색기에서 실제 소각 트랜잭션과 수익 재원을 직접 검증하세요.",
      hi: "अनुशासन: एक्सप्लोरर पर बर्न TxHash और वास्तविक राजस्व स्रोत की पुष्टि करें।",
    },
  },
  {
    kind: "listing",
    bias: "mixed",
    label: { zh: "头部交易所上线 (Tier-1 Listing)", en: "Tier-1 Exchange Listing", ko: "대형 거래소 상장", hi: "टियर-1 एक्सचेंज लिस्टिंग" },
    shortTerm: {
      zh: "公告后数分钟内垂直拉升 20%–80%，开盘后 1–6 小时极易遭遇埋伏盘集中获利砸盘。",
      en: "Vertical 20%–80% spike on announcement; early buyers often distribute heavily within 1–6 hours of open.",
      ko: "공시 직후 수 분 내 급등(20~80%) 후 상장 개시 1~6시간 내 차익 매물이 쏟아지는 경향.",
      hi: "घोषणा पर 20%–80% तेज़ उछाल, लेकिन ओपनिंग के 1–6 घंटे में भारी मुनाफावसूली आम है।",
    },
    midTerm: {
      zh: "新增流动性与法币入口长期有利，但通常需经历 2–4 周回踩洗盘才走出二段趋势。",
      en: "Broader liquidity helps long-term, yet most listings retrace for 2–4 weeks before finding a base.",
      ko: "장기 유동성 개선에는 긍정적이나 보통 2~4주의 조정 바닥 다지기가 뒤따릅니다.",
      hi: "नई लिक्विडिटी दीर्घकालिक लाभ देती है, पर पहले 2–4 सप्ताह का करेक्शन सामान्य है।",
    },
    trap: {
      zh: "开盘前 5 分钟市价 FOMO 追高，直接买在短期最高点。",
      en: "Market-buying during the first 5 minutes of spot open right into insider exit liquidity.",
      ko: "상장 첫 5분 시장가 추격 매수로 단기 고점에 물리는 전형적 함정.",
      hi: "लिस्टिंग के पहले 5 मिनट में मार्केट ऑर्डर से खरीदना सबसे जोखिम भरा होता है।",
    },
    discipline: {
      zh: "纪律：永不追上市第一根小时线；若有早期仓位可分批止盈，新入场等首轮回踩企稳。",
      en: "Discipline: Never chase the opening candle; scale out early longs or wait for post-listing consolidation.",
      ko: "규율: 상장 첫 캔들을 추격하지 말고 보유 물량은 분할 익절, 신규 진입은 눌림 확인 후 대응하세요.",
      hi: "अनुशासन: ओपनिंग कैंडल का पीछा न करें; शुरुआती पोजीशन पर आंशिक मुनाफा लें।",
    },
  },
  {
    kind: "hack",
    bias: "bearish",
    label: { zh: "协议黑客攻击 / 脱锚突发 (Hack / Depeg)", en: "Protocol Exploit / Depeg Alert", ko: "프로토콜 해킹·디페깅 속보", hi: "प्रोटोकॉल हैक / डीपेग अलर्ट" },
    shortTerm: {
      zh: "恐慌抛售在 10 分钟内击穿池子流动性，伴随大量钓鱼“赔付链接”趁火打劫。",
      en: "Panic selling drains pools within 10 minutes while phishing 'reimbursement' links flood social media.",
      ko: "10분 내 유동성 급감 및 패닉 매도가 발생하며 가짜 보상 피싱 링크가 쏟아집니다.",
      hi: "10 मिनट में पूल खाली होने लगता है और सोशल मीडिया पर नकली मुआवज़ा लिंक फैलते हैं।",
    },
    midTerm: {
      zh: "能否恢复取决于失窃额占国库比例、白帽追回进度与是否触发致命增发稀释。",
      en: "Recovery depends strictly on loss vs. treasury ratio, white-hat recovery, and dilution mechanics.",
      ko: "국고 대비 피해 비율, 화이트햇 회수 여부, 추가 발행 희석 여부가 회복을 결정합니다.",
      hi: "रिकवरी ट्रेज़री के मुकाबले नुकसान के अनुपात और फंड वापसी पर निर्भर करती है।",
    },
    trap: {
      zh: "未核实是否彻底止血就贸然“接飞刀”，或误点假公告赔付链接二次被盗。",
      en: "Catching a falling knife before the exploit is patched, or signing a fake 'claim refund' drainer.",
      ko: "취약점 차단 전 섣부른 저점 매수 또는 가짜 보상 청구 링크 서명으로 2차 피해를 입는 실수.",
      hi: "हैक रुकने से पहले खरीदना या नकली रिफंड लिंक पर साइन करके दोबारा चोरी का शिकार होना।",
    },
    discipline: {
      zh: "纪律：先核对链上攻击交易、立即撤销对受损合约授权、绝不点陌生赔付链接。",
      en: "Discipline: Verify on-chain exploit tx, revoke approvals to affected contracts immediately, ignore DM refund links.",
      ko: "규율: 온체인 공격 해시를 확인하고 피해 컨트랙트 승인을 즉시 해제하며 보상 링크를 절대 클릭하지 마세요.",
      hi: "अनुशासन: ऑन-चेन हैक जांचें, प्रभावित कॉन्ट्रैक्ट का अप्रूवल तुरंत रद्द करें और नकली रिफंड लिंक से बचें।",
    },
  },
];

export function CryptopanicSignals({ lang }: { lang: Lang }) {
  const [selectedKind, setSelectedKind] = useState<EventKind>("macro");
  const [regime, setRegime] = useState<"bull" | "chop" | "bear">("chop");
  const [leverage, setLeverage] = useState<"spot" | "low" | "high">("spot");

  const active = SIGNAL_EVENTS.find((e) => e.kind === selectedKind) || SIGNAL_EVENTS[0];

  const baseRisk =
    selectedKind === "hack"
      ? 85
      : selectedKind === "listing" || selectedKind === "macro"
        ? 65
        : selectedKind === "unlock"
          ? 60
          : 40;
  const levAdd = leverage === "high" ? 28 : leverage === "low" ? 10 : -12;
  const regAdd = regime === "bear" && active.bias !== "bullish" ? 10 : regime === "bull" && active.bias === "bullish" ? -8 : 0;
  const riskScore = Math.max(10, Math.min(99, baseRisk + levAdd + regAdd));

  const simVerdict =
    riskScore >= 80
      ? pick(
          {
            zh: "极高爆仓 / 情绪踩踏风险：严禁开高倍合约或市价追单，优先防守现金与撤销高危授权。",
            en: "Extreme whipsaw/liquidation hazard: forbid high leverage or market-chasing; protect capital first.",
            ko: "극심한 청산·패닉 위험: 고배율 및 시장가 추격 금지, 자본 방어가 최우선입니다.",
            hi: "अत्यधिक लिक्विडेशन जोखिम: उच्च लीवरेज और मार्केट चेज़िंग बंद करें; पूंजी सुरक्षित रखें।",
          },
          lang
        )
      : riskScore >= 55
        ? pick(
            {
              zh: "中高波动博弈区：小仓位现货观察、设好止损边界，避免被首波假突破洗出场。",
              en: "Elevated volatility zone: keep spot sizing conservative and wait for post-event structure confirmation.",
              ko: "중고 변동성 구간: 소액 현물 대응과 손절 기준 설정 후 추세 확인을 권장합니다.",
              hi: "उच्च अस्थिरता क्षेत्र: स्पॉट आकार सीमित रखें और इवेंट के बाद पुष्टि की प्रतीक्षा करें।",
            },
            lang
          )
        : pick(
            {
              zh: "可控风险区：可按既定计划核验链上基本面后分批执行，切忌因情绪临时加仓。",
              en: "Controlled risk zone: execute pre-planned spot tranches only after verifying on-chain facts.",
              ko: "관리 가능한 리스크 구간: 온체인 사실 검증 후 사전에 정한 분할 계획대로 대응하세요.",
              hi: "नियंत्रित जोखिम क्षेत्र: ऑन-चेन तथ्य सत्यापित करने के बाद ही पूर्व-नियोजित स्पॉट कदम उठाएं।",
            },
            lang
          );

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
          <Radio className="h-5 w-5 text-[var(--wk-cobalt)]" />
          {pick(
            {
              zh: "5 大快讯事件分类词典与情绪推演器",
              en: "5-Event Crypto News Taxonomy & Sentiment Simulator",
              ko: "5대 크립토 속보 이벤트 사전 및 심리 시뮬레이터",
              hi: "5-इवेंट क्रिप्टो न्यूज़ शब्दकोश और सेंटीमेंट सिम्युलेटर",
            },
            lang
          )}
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {SIGNAL_EVENTS.map((ev) => (
            <button
              key={ev.kind}
              type="button"
              onClick={() => setSelectedKind(ev.kind)}
              className={`min-h-[38px] cursor-pointer rounded-lg border px-3 text-xs font-bold ${
                selectedKind === ev.kind
                  ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt)] text-white"
                  : "border-[var(--wk-border)] bg-[var(--wk-sidebar)] text-[var(--wk-ink)] hover:border-[var(--wk-cobalt)]"
              }`}
            >
              {pick(ev.label, lang)}
            </button>
          ))}
        </div>

        {/* Event Anatomy */}
        <div className="mt-5 grid gap-3.5 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-4">
            <div className="text-xs font-bold text-[var(--wk-cobalt)]">
              {pick({ zh: "短期影响规律 (15m – 24h)", en: "Short-Term Pattern (15m – 24h)", ko: "단기 반응 패턴 (15분~24시간)", hi: "अल्पकालिक पैटर्न (15m–24h)" }, lang)}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
              {pick(active.shortTerm, lang)}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-4">
            <div className="text-xs font-bold text-[var(--wk-cobalt)]">
              {pick({ zh: "中期传导规律 (7d – 30d)", en: "Mid-Term Follow-Through (7d – 30d)", ko: "중기 추세 패턴 (7~30일)", hi: "मध्यम अवधि प्रभाव (7–30 दिन)" }, lang)}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
              {pick(active.midTerm, lang)}
            </p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              {pick({ zh: "散户高频踩坑点", en: "Classic Retail Trap", ko: "개인 투자자 대표 함정", hi: "आम रिटेल जाल" }, lang)}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-rose-950">{pick(active.trap, lang)}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              {pick({ zh: "标准交易纪律", en: "Execution Discipline", ko: "실전 트레이딩 규율", hi: "ट्रेडिंग अनुशासन" }, lang)}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-950">
              {pick(active.discipline, lang)}
            </p>
          </div>
        </div>

        {/* Interactive Simulator Controls */}
        <div className="mt-5 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)]/50 p-4">
          <div className="text-xs font-bold text-[var(--wk-ink)]">
            {pick(
              {
                zh: "情景情绪与仓位风险推演（选择市场环境与仓位类型）",
                en: "Interactive Scenario & Position Risk Simulator",
                ko: "시장 국면·포지션별 리스크 시뮬레이터",
                hi: "इंटरैक्टिव परिदृश्य और जोखिम सिम्युलेटर",
              },
              lang
            )}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <div className="text-[11px] font-semibold text-[var(--wk-ink-muted)]">
                {pick({ zh: "当前大盘环境", en: "Market Regime", ko: "시장 국면", hi: "बाज़ार की स्थिति" }, lang)}
              </div>
              <div className="mt-1.5 flex gap-1.5">
                {(
                  [
                    ["bull", { zh: "牛市情绪", en: "Bull", ko: "강세장", hi: "बुल" }],
                    ["chop", { zh: "震荡分化", en: "Chop", ko: "횡보장", hi: "साइडवेज़" }],
                    ["bear", { zh: "熊市避险", en: "Bear", ko: "약세장", hi: "बेयर" }],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setRegime(k)}
                    className={`flex-1 cursor-pointer rounded-md border py-1.5 text-xs font-semibold ${
                      regime === k
                        ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt)] text-white"
                        : "border-[var(--wk-border)] bg-white text-[var(--wk-ink)]"
                    }`}
                  >
                    {pick(lbl, lang)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[var(--wk-ink-muted)]">
                {pick({ zh: "拟采用仓位工具", en: "Position Type", ko: "포지션 유형", hi: "पोजीशन प्रकार" }, lang)}
              </div>
              <div className="mt-1.5 flex gap-1.5">
                {(
                  [
                    ["spot", { zh: "现货", en: "Spot", ko: "현물", hi: "स्पॉट" }],
                    ["low", { zh: "低倍 ≤3x", en: "≤3x Lev", ko: "저배 ≤3x", hi: "≤3x" }],
                    ["high", { zh: "高倍 ≥10x", en: "≥10x Lev", ko: "고배 ≥10x", hi: "≥10x" }],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setLeverage(k)}
                    className={`flex-1 cursor-pointer rounded-md border py-1.5 text-xs font-semibold ${
                      leverage === k
                        ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt)] text-white"
                        : "border-[var(--wk-border)] bg-white text-[var(--wk-ink)]"
                    }`}
                  >
                    {pick(lbl, lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 rounded-lg border border-[var(--wk-border)] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs leading-relaxed text-[var(--wk-ink)]">{simVerdict}</div>
            <div className="shrink-0 text-right">
              <div className="text-[10px] font-semibold uppercase text-[var(--wk-ink-subtle)]">
                Risk Index
              </div>
              <div
                className={`font-mono-code text-2xl font-extrabold ${
                  riskScore >= 80
                    ? "text-rose-600"
                    : riskScore >= 55
                      ? "text-amber-600"
                      : "text-emerald-700"
                }`}
              >
                {riskScore} / 100
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
