"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  Search,
  ShieldAlert,
  Sliders,
  XCircle,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";

type L4 = Record<Lang, string>;
function pick(map: L4, lang: Lang): string {
  return map[lang] || map.en;
}

/* ============================================================================
 * PRODUCT 1: Binance Academy Benchmark — Tiered Web3 Encyclopedia + 5-Q Quiz
 * ============================================================================ */

type Level = "beginner" | "intermediate" | "veteran";

interface AcademyCard {
  id: string;
  level: Level;
  tag: L4;
  title: L4;
  body: L4;
  rule: L4;
}

const ACADEMY_CARDS: AcademyCard[] = [
  {
    id: "seed-custody",
    level: "beginner",
    tag: { zh: "钱包底层", en: "Wallet Custody", ko: "지갑 보관", hi: "वॉलेट सुरक्षा" },
    title: {
      zh: "助记词、私钥与公钥地址的本质区别",
      en: "Seed Phrase vs. Private Key vs. Public Address",
      ko: "시드 구문·개인키·공개 주소의 본질적 차이",
      hi: "सीड वाक्यांश, निजी कुंजी और पब्लिक एड्रेस में अंतर",
    },
    body: {
      zh: "公钥地址像银行卡号，可以公开收款和在区块浏览器只读查询；私钥/12或24词助记词相当于最高资产控制权，任何拿到它的人无需密码即可直接转走全部链上资产。",
      en: "Your public address is like an account number safe to share for receiving funds or read-only explorer checks. Your 12/24-word seed phrase equals absolute custody—anyone holding it can sweep every chain immediately.",
      ko: "공개 주소는 계좌번호처럼 공유할 수 있지만, 12/24단어 시드 구문과 개인키는 절대 소유권 자체이므로 유출 즉시 모든 자산이 탈취될 수 있습니다.",
      hi: "पब्लिक एड्रेस खाता संख्या जैसा है जिसे साझा किया जा सकता है, जबकि 12/24 शब्दों का सीड वाक्यांश पूर्ण स्वामित्व है—इसके लीक होते ही पूरी संपत्ति चोरी हो सकती है।",
    },
    rule: {
      zh: "铁律：离线手抄保存，绝不截图、绝不存云盘、绝不在任何网页输入。",
      en: "Rule: Write offline on paper/steel; never screenshot, cloud-sync, or type into any website.",
      ko: "원칙: 종이·스틸에 오프라인 보관하고 캡처·클라우드 저장·웹 입력을 절대 금지하세요.",
      hi: "नियम: कागज़/स्टील पर ऑफ़लाइन लिखें; कभी स्क्रीनशॉट, क्लाउड या वेबसाइट पर न डालें।",
    },
  },
  {
    id: "gas-rpc",
    level: "beginner",
    tag: { zh: "链上燃料", en: "Gas & RPC", ko: "가스·RPC", hi: "गैस और RPC" },
    title: {
      zh: "Gas 费到底付给了谁？什么是 RPC 与 Chain ID 6714？",
      en: "Who Receives Gas Fees? Understanding RPC & Chain ID 6714",
      ko: "가스비는 누구에게 갈까? RPC와 Chain ID 6714 이해하기",
      hi: "गैस शुल्क किसे मिलता है? RPC और Chain ID 6714 को समझें",
    },
    body: {
      zh: "Gas 费付给打包区块的链上验证节点而非钱包 App。RPC 是钱包读取区块链和广播交易的网关；切换网络时必须核对正确 Chain ID（如 Anubis 主网为 6714，官方优先 rpc.anubispace.org）。",
      en: "Gas fees compensate block validators—never the wallet UI. RPC endpoints act as your gateway to read chain state and broadcast transactions; always verify Chain ID (e.g., Anubis Mainnet = 6714).",
      ko: "가스비는 지갑 앱이 아닌 블록 검증자에게 지급됩니다. RPC는 블록체인과 통신하는 게이트웨이이며, Anubis 메인넷(Chain ID 6714) 등 정확한 체인 ID를 확인해야 합니다.",
      hi: "गैस शुल्क ब्लॉक वैलिडेटर को जाता है, वॉलेट ऐप को नहीं। RPC नेटवर्क से जुड़ने का गेटवे है; लेनदेन से पहले सही Chain ID (जैसे Anubis Mainnet = 6714) जांचें।",
    },
    rule: {
      zh: "铁律：转账前核对网络与原生 Gas 币余额，优先官方主 RPC。",
      en: "Rule: Verify network ID and native gas balance before sending; prefer official primary RPCs.",
      ko: "원칙: 송금 전 체인 ID와 네이티브 가스 잔액을 확인하고 공식 RPC를 우선 사용하세요.",
      hi: "नियम: भेजने से पहले नेटवर्क और नेटिव गैस बैलेंस जांचें, आधिकारिक RPC को प्राथमिकता दें।",
    },
  },
  {
    id: "explorer-readonly",
    level: "beginner",
    tag: { zh: "账本核验", en: "Verification", ko: "온체인 검증", hi: "ऑन-चेन सत्यापन" },
    title: {
      zh: "怎么在不连钱包的前提下查账、查合约与验真伪？",
      en: "How to Audit Transactions & Contracts Without Connecting a Wallet",
      ko: "지갑 연결 없이 거래·컨트랙트 진위를 확인하는 법",
      hi: "वॉलेट कनेक्ट किए बिना लेनदेन और कॉन्ट्रैक्ट कैसे जांचें",
    },
    body: {
      zh: "所有公开链上数据均完全透明。只需复制公开 0x 地址或交易哈希（TxHash）粘贴进只读区块浏览器（如 ailgns.dev/#/scan），即可核查余额、代币转账路径与授权状态，零风险。",
      en: "Public blockchains are completely readable without authentication. Paste any 0x address or TxHash into a read-only explorer (such as ailgns.dev/#/scan) to inspect balances, transfers, and approvals with zero signing risk.",
      ko: "공개 0x 주소나 트랜잭션 해시만 읽기 전용 탐색기(ailgns.dev/#/scan 등)에 붙여넣으면 지갑 연결 없이 잔액·전송 내역·승인 상태를 안전하게 확인할 수 있습니다.",
      hi: "कोई भी 0x पता या TxHash रीड-ओनली एक्सप्लोरर (जैसे ailgns.dev/#/scan) में पेस्ट करके बिना वॉलेट कनेक्ट किए बैलेंस और अप्रूवल जांचें।",
    },
    rule: {
      zh: "铁律：先只读核验合约地址与交易状态，再决定是否签名交互。",
      en: "Rule: Always verify contract addresses read-only before opening a signing prompt.",
      ko: "원칙: 서명 전에 반드시 읽기 전용 탐색기로 컨트랙트 주소를 먼저 검증하세요.",
      hi: "नियम: हस्ताक्षर करने से पहले हमेशा रीड-ओनली एक्सप्लोरर पर कॉन्ट्रैक्ट पता सत्यापित करें।",
    },
  },
  {
    id: "amm-slippage",
    level: "intermediate",
    tag: { zh: "DEX 机制", en: "AMM Mechanics", ko: "AMM 구조", hi: "AMM तंत्र" },
    title: {
      zh: "AMM 滑点、价格冲击与无常损失（Impermanent Loss）",
      en: "AMM Slippage, Price Impact & Impermanent Loss",
      ko: "AMM 슬리피지·가격 충격 및 비영구적 손실(IL)",
      hi: "AMM स्लिपेज, प्राइस इम्पैक्ट और इम्परमानेंट लॉस",
    },
    body: {
      zh: "在恒定乘积池（x·y=k）中，大额单笔成交会推高价格冲击；而做市商（LP）在两币比价剧烈偏离时，池内自动再平衡会导致持币价值相对单纯囤币产生“无常损失”。",
      en: "In constant-product AMMs (x·y=k), large swaps relative to pool depth cause high price impact. Liquidity providers face impermanent loss whenever the price ratio diverges sharply from deposit time.",
      ko: "x·y=k 풀에서 유동성 대비 큰 주문은 높은 가격 충격을 유발하며, 유동성 공급자(LP)는 가격 비율이 크게 변동할 때 단순 보유 대비 비영구적 손실을 겪을 수 있습니다.",
      hi: "x·y=k पूल में बड़े स्वैप से अधिक प्राइस इम्पैक्ट होता है, और कीमत का अनुपात बदलने पर LP को इम्परमानेंट लॉस का सामना करना पड़ सकता है।",
    },
    rule: {
      zh: "实操：滑点容忍度保持最小可用值，大额交易优先分拆或比对 OTC 报价。",
      en: "Practice: Keep slippage tolerance tight; split large orders or compare non-custodial OTC quotes.",
      ko: "실전: 슬리피지 허용치를 최소화하고 대량 거래는 분할하거나 비수탁 OTC 호가를 비교하세요.",
      hi: "अभ्यास: स्लिपेज कम रखें; बड़े ऑर्डर बांटें या नॉन-कस्टोडियल OTC कोट की तुलना करें।",
    },
  },
  {
    id: "approve-vs-otc",
    level: "intermediate",
    tag: { zh: "交易成本", en: "Execution Math", ko: "체결 비용", hi: "ट्रेडिंग लागत" },
    title: {
      zh: "ERC-20 授权（Approve）与非托管 OTC 托管成交逻辑",
      en: "ERC-20 Approvals vs. Non-Custodial OTC Escrow Execution",
      ko: "ERC-20 승인(Approve)과 비수탁 OTC 에스크로 체결 구조",
      hi: "ERC-20 अप्रूवल बनाम नॉन-कस्टोडियल OTC एस्क्रो",
    },
    body: {
      zh: "在 DEX 卖币需先对路由合约发一笔 approve 授权；对带链上卖出税的代币，直接在 AMM 卖出会触发池子扣税和滑点。非托管 OTC 通过智能合约锁仓撮合，买卖双方原子交割、无中间人卷款风险。",
      en: "Swapping ERC-20 tokens on a DEX requires granting an allowance to a router. For tokens with DEX sell taxes or thin pools, smart-contract OTC escrow settles atomically peer-to-peer without custodial intermediaries.",
      ko: "DEX 거래에는 라우터 승인이 필요하며 매도세가 있는 토큰은 슬리피지와 세금이 발생합니다. 비수탁 OTC 에스크로는 스마트 컨트랙트가 원자적으로 결제를 체결해 중개 리스크를 제거합니다.",
      hi: "DEX पर बेचने के लिए राउटर अप्रूवल चाहिए। टैक्स वाले टोकन के लिए नॉन-कस्टोडियल OTC एस्क्रो स्मार्ट कॉन्ट्रैक्ट के जरिए सुरक्षित एटॉमिक सेटलमेंट देता है।",
    },
    rule: {
      zh: "实操：按需授权精确额度，定期撤销闲置无限授权；大额交易优先核对实际净到手金额。",
      en: "Practice: Approve exact amounts when possible, revoke stale allowances, and always compare net output.",
      ko: "실전: 가능하면 필요 수량만 승인하고 사용하지 않는 승인은 정기적으로 해제하세요.",
      hi: "अभ्यास: सटीक राशि ही अप्रूव करें, पुराने अप्रूवल रद्द करें और नेट आउटपुट तुलना करें।",
    },
  },
  {
    id: "pol-gauge",
    level: "intermediate",
    tag: { zh: "流动性治理", en: "Liquidity Design", ko: "유동성 거버넌스", hi: "लिक्विडिटी मॉडल" },
    title: {
      zh: "协议自有流动性（POL）与流动性挖矿的可持续性",
      en: "Protocol-Owned Liquidity (POL) vs. Mercenary Liquidity Mining",
      ko: "프로토콜 소유 유동성(POL)과 용병 유동성 채굴의 차이",
      hi: "प्रोटोकॉल-ओन्ड लिक्विडिटी (POL) बनाम लिक्विडिटी माइनिंग",
    },
    body: {
      zh: "单纯靠高通胀补贴租来的 LP 资金一旦补贴下降就会撤池砸盘；POL 模式让协议国库永久持有核心交易对流动性并持续沉淀交易手续费，显著增强抗挤兑韧性。",
      en: "Rented liquidity driven purely by high token emissions leaves the moment rewards drop. POL lets the protocol treasury permanently own core LP depth and capture trading fees continuously.",
      ko: "단순 인플레이션 보상으로 유치한 유동성은 보상이 줄면 즉시 이탈하지만, POL은 프로토콜 국고가 유동성을 직접 보유해 거래 수수료와 깊이를 안정화합니다.",
      hi: "केवल उच्च रिवॉर्ड से किराए पर ली गई लिक्विडिटी जल्दी निकल जाती है, जबकि POL में प्रोटोकॉल स्वयं स्थायी लिक्विडिटी और शुल्क अर्जित करता है।",
    },
    rule: {
      zh: "实操：看协议深度时，区分「租来的 TVL」与「协议永久沉淀的 POL」。",
      en: "Practice: Separate rented incentive TVL from permanent protocol-owned liquidity.",
      ko: "실전: TVL을 볼 때 단기 임대 유동성과 영구적 POL 비중을 반드시 구분하세요.",
      hi: "अभ्यास: TVL का विश्लेषण करते समय अस्थायी और स्थायी POL लिक्विडिटी में अंतर करें।",
    },
  },
  {
    id: "eip7702-defense",
    level: "veteran",
    tag: { zh: "账户抽象安全", en: "EIP-7702 Security", ko: "EIP-7702 보안", hi: "EIP-7702 सुरक्षा" },
    title: {
      zh: "EIP-7702 委托机制如何被黑客滥用为自动扫币器？",
      en: "How EIP-7702 Delegations Enable Auto-Sweeper Drainers",
      ko: "EIP-7702 위임 기능이 자동 스윕 해킹에 악용되는 원리",
      hi: "EIP-7702 डेलिगेशन का ऑटो-स्वीपर हैक में दुरुपयोग कैसे होता है",
    },
    body: {
      zh: "EIP-7702 允许普通 EOA 临时指向智能合约代码（链上呈现 0xef0100 前缀）。若用户误签了未知 7702 授权，攻击者可将恶意合约挂载到你的地址上，自动秒转后续所有入账 Gas 与代币。",
      en: "EIP-7702 lets an EOA attach contract code (visible via `eth_getCode` prefix `0xef0100`). Signing a malicious 7702 authorization attaches a sweeper contract directly to your EOA that intercepts future funds.",
      ko: "EIP-7702는 EOA 주소에 컨트랙트 코드를 위임(`0xef0100`)합니다. 출처 불명 7702 서명을 승인하면 이후 입금되는 가스와 토큰이 자동 탈취될 수 있습니다.",
      hi: "EIP-7702 किसी EOA को कॉन्ट्रैक्ट कोड (`0xef0100`) से जोड़ता है। अनजान 7702 हस्ताक्षर करने पर आपके वॉलेट में आने वाले सभी फंड ऑटो-स्वीप हो सकते हैं।",
    },
    rule: {
      zh: "老手红线：绝不签来源不明的 7702 Authorization，定期用只读扫描查 eth_getCode。",
      en: "Veteran rule: Never sign unknown 7702 authorizations; audit `eth_getCode` read-only regularly.",
      ko: "고급 원칙: 알 수 없는 7702 위임 서명을 거부하고 주기적으로 `eth_getCode` 상태를 점검하세요.",
      hi: "नियम: अनजान 7702 ऑथराइज़ेशन कभी साइन न करें और `eth_getCode` की जांच करते रहें।",
    },
  },
  {
    id: "permit2-offline",
    level: "veteran",
    tag: { zh: "离线签名陷阱", en: "Permit2 & EIP-712", ko: "Permit2 서명", hi: "Permit2 सिग्नेचर" },
    title: {
      zh: "为什么“免 Gas 签名”照样能瞬间转走你的稳定币？",
      en: "Why Gasless EIP-712 / Permit2 Signatures Can Drain Stablecoins",
      ko: "가스비가 0원인 Permit2 오프체인 서명이 위험한 이유",
      hi: "बिना गैस वाला Permit2 सिग्नेचर भी स्टेबलकॉइन कैसे खाली कर सकता है",
    },
    body: {
      zh: "EIP-2612 Permit 与 Uniswap Permit2 允许用户在链下签一段 EIP-712 结构化消息来授予 spender 提币额度，攻击者拿到签名后自己付 Gas 上链即可一次性扣光授权代币。",
      en: "EIP-2612 Permit and Permit2 let spenders submit your off-chain EIP-712 signature on-chain and pay gas themselves—meaning a 'free' signature popup can authorize a full token drain.",
      ko: "Permit/Permit2는 가스비 없는 오프체인 EIP-712 서명만으로 출금 권한을 부여하므로, 공격자가 대신 가스를 내고 토큰을 전액 인출할 수 있습니다.",
      hi: "Permit/Permit2 में ऑफ-चेन EIP-712 हस्ताक्षर से स्पेंडर को अनुमति मिल जाती है और हमलावर खुद गैस भरकर टोकन निकाल सकता है।",
    },
    rule: {
      zh: "老手红线：看到 Permit / PermitBatch / spender / deadline 字样，必先逐字核对域名与合约地址。",
      en: "Veteran rule: Whenever a popup shows Permit, spender, and deadline, verify domain and spender byte-for-byte.",
      ko: "고급 원칙: 팝업에 Permit·spender·deadline이 보이면 도메인과 컨트랙트 주소를 반드시 대조하세요.",
      hi: "नियम: पॉपअप में Permit, spender और deadline दिखते ही डोमेन और कॉन्ट्रैक्ट पता ध्यान से जांचें।",
    },
  },
  {
    id: "mev-sandwich",
    level: "veteran",
    tag: { zh: "执行博弈", en: "MEV Defense", ko: "MEV 방어", hi: "MEV सुरक्षा" },
    title: {
      zh: "三明治夹子攻击（Sandwich MEV）原理与防护思路",
      en: "How Sandwich MEV Works & Practical Execution Defenses",
      ko: "샌드위치 MEV 공격 원리와 실전 방어 전략",
      hi: "सैंडविच MEV अटैक कैसे काम करता है और इससे कैसे बचें",
    },
    body: {
      zh: "当你的大额 DEX 买单设置过宽滑点（如 3%–5%）进入公共内存池，MEV 机器人会在你之前抢先买入拉高价格、在你成交后立刻卖出吃掉你的滑点差价。",
      en: "When a large DEX swap with wide slippage (e.g., 3%–5%) enters a public mempool, MEV bots front-run to push price up and back-run right after your fill to pocket the spread.",
      ko: "높은 슬리피지(3~5%) 주문이 공개 멤풀에 노출되면 MEV 봇이 선행 매수 후 즉시 매도하여 차익을 가로챕니다.",
      hi: "अधिक स्लिपेज वाले बड़े DEX ऑर्डर पब्लिक मेमपूल में जाते ही MEV बॉट फ्रंट-रन और बैक-रन करके आपका मार्जिन काट लेते हैं।",
    },
    rule: {
      zh: "老手红线：收紧滑点、使用限价单或链上非托管 OTC 固定价成交。",
      en: "Veteran rule: Tighten slippage caps, use limit orders, or settle via fixed-price non-custodial OTC.",
      ko: "고급 원칙: 슬리피지를 좁히고 지정가 주문이나 고정가 비수탁 OTC를 활용하세요.",
      hi: "नियम: स्लिपेज सीमित रखें, लिमिट ऑर्डर या फिक्स्ड-प्राइस नॉन-कस्टोडियल OTC चुनें।",
    },
  },
];

interface AcademyQuizQ {
  id: string;
  correctIdx: number;
  q: L4;
  opts: Record<Lang, string[]>;
  explain: L4;
}

const ACADEMY_QUIZ: AcademyQuizQ[] = [
  {
    id: "q1",
    correctIdx: 1,
    q: {
      zh: "1. 下列哪一项信息可以安全发给别人用来收款或做只读链上查账？",
      en: "1. Which item is safe to share publicly for receiving funds or read-only explorer checks?",
      ko: "1. 입금 수령이나 읽기 전용 탐색기 조회를 위해 공개해도 안전한 정보는?",
      hi: "1. फंड प्राप्त करने या रीड-ओनली जांच के लिए कौन-सी जानकारी साझा करना सुरक्षित है?",
    },
    opts: {
      zh: ["12 个英文单词的助记词", "以 0x 开头的公开钱包地址", "钱包导出的 64 位十六进制私钥"],
      en: ["Your 12-word seed phrase", "Your public 0x wallet address", "Your 64-hex private key"],
      ko: ["12단어 시드 구문", "0x로 시작하는 공개 지갑 주소", "64자리 16진수 개인키"],
      hi: ["12 शब्दों का सीड वाक्यांश", "0x से शुरू होने वाला पब्लिक वॉलेट पता", "64-अक्षर की निजी कुंजी"],
    },
    explain: {
      zh: "正确！公开 0x 地址仅用于收款和只读查询；助记词与私钥绝对禁止外传。",
      en: "Correct! Only the public 0x address is shareable; never disclose your seed phrase or private key.",
      ko: "정답입니다! 0x 공개 주소만 공유할 수 있으며 시드 구문과 개인키는 절대 공개 금지입니다.",
      hi: "सही! केवल 0x पब्लिक एड्रेस साझा किया जा सकता है; सीड वाक्यांश या निजी कुंजी कभी नहीं।",
    },
  },
  {
    id: "q2",
    correctIdx: 2,
    q: {
      zh: "2. 陌生空投站弹出一条“0 Gas 费签名”，详情里出现 `Permit`、`spender` 和 `MAX_UINT256`，这代表什么？",
      en: "2. An unfamiliar airdrop site requests a 'zero-gas signature' containing `Permit`, `spender`, and `MAX_UINT256`. What is happening?",
      ko: "2. 낯선 에어드랍 사이트가 가스비 없는 서명 팝업에 `Permit`, `spender`, `MAX_UINT256`을 띄웠다면?",
      hi: "2. एक अनजान एयरड्रॉप साइट `Permit`, `spender` और `MAX_UINT256` के साथ '0 गैस सिग्नेचर' मांगे तो इसका क्या अर्थ है?",
    },
    opts: {
      zh: ["只是免费登录验证，没有任何风险", "网站正在给你空投 Gas 补贴", "正在索取你钱包代币的无限额扣款授权，签完攻击者可不花你 Gas 直接盗币"],
      en: ["Harmless login check with zero risk", "The site is sending you free gas", "It requests unlimited off-chain token spending permission—signing lets attackers drain your tokens"],
      ko: ["단순 로그인 확인으로 안전하다", "무료 가스비를 지급하는 절차다", "토큰 무제한 출금 권한을 요구하는 피싱 서명으로, 서명 시 자산이 탈취된다"],
      hi: ["यह केवल सुरक्षित लॉगिन जांच है", "साइट आपको मुफ्त गैस भेज रही है", "यह आपके टोकन की अनलिमिटेड निकासी अनुमति मांग रहा है—साइन करते ही चोरी हो सकती है"],
    },
    explain: {
      zh: "免 Gas 的 Permit 签名同样具备划转 ERC-20 资产的法律与合约效力，务必立刻拒绝陌生 Permit 授权。",
      en: "Gasless Permit signatures authorize real token transfers. Always reject unfamiliar Permit prompts.",
      ko: "가스비가 없더라도 Permit 서명은 실제 출금 권한을 위임하므로 즉시 거부해야 합니다.",
      hi: "बिना गैस वाला Permit सिग्नेचर भी असली टोकन निकासी की अनुमति देता है—इसे तुरंत अस्वीकार करें।",
    },
  },
  {
    id: "q3",
    correctIdx: 0,
    q: {
      zh: "3. 你打算在一笔大额 DEX 兑换中避免三明治夹子攻击（MEV）和高滑点损耗，哪项做法最合理？",
      en: "3. To avoid sandwich MEV and excessive slippage on a large trade, which action is best?",
      ko: "3. 대규모 거래에서 샌드위치 MEV와 과도한 슬리피지를 피하는 가장 좋은 방법은?",
      hi: "3. बड़े ट्रेड में सैंडविच MEV और अधिक स्लिपेज से बचने का सबसे सही तरीका क्या है?",
    },
    opts: {
      zh: ["设置较窄的合理滑点、分批成交或比对固定价非托管 OTC 净到手价", "把滑点拉到 15% 确保秒成交", "把私钥交给陌生代操机器人帮买"],
      en: ["Keep slippage tight, split orders, or compare fixed-price non-custodial OTC net output", "Set slippage to 15% so it fills fast", "Give your private key to a random Telegram trading bot"],
      ko: ["슬리피지를 좁히고 분할 주문하거나 고정가 비수탁 OTC와 실수령액을 비교한다", "빠른 체결을 위해 슬리피지를 15%로 올린다", "낯선 텔레그램 봇에 개인키를 맡긴다"],
      hi: ["स्लिपेज कम रखें, ऑर्डर बांटें या फिक्स्ड-प्राइस नॉन-कस्टोडियल OTC तुलना करें", "जल्दी फिल होने के लिए 15% स्लिपेज सेट करें", "अनजान टेलीग्राम बॉट को निजी कुंजी दें"],
    },
    explain: {
      zh: "高滑点等同于向 MEV 机器人敞开最大价差空间；收紧滑点并对比非托管 OTC 净成交价是最稳妥的纪律。",
      en: "Wide slippage hands guaranteed profit to MEV bots. Tight slippage or fixed-price non-custodial OTC protects execution.",
      ko: "높은 슬리피지는 MEV 봇에게 수익을 헌납하는 셈입니다. 좁은 슬리피지와 비수탁 OTC 비교가 안전합니다.",
      hi: "अधिक स्लिपेज MEV बॉट्स को मुनाफा देता है; कम स्लिपेज या नॉन-कस्टोडियल OTC सुरक्षित विकल्प है।",
    },
  },
  {
    id: "q4",
    correctIdx: 1,
    q: {
      zh: "4. 在 Anubis 主网（Chain ID 6714）核验某合约地址与历史记录时，最安全的起点是？",
      en: "4. What is the safest first step to verify a contract address on Anubis Mainnet (Chain ID 6714)?",
      ko: "4. Anubis 메인넷(Chain ID 6714)에서 컨트랙트 주소를 검증할 때 가장 안전한 첫 단계는?",
      hi: "4. Anubis Mainnet (Chain ID 6714) पर किसी कॉन्ट्रैक्ट पते की जांच का सबसे सुरक्षित पहला कदम क्या है?",
    },
    opts: {
      zh: ["先转一小笔钱进去测试看看能不能退回来", "在只读区块浏览器（如 ailgns.dev/#/scan）免连钱包核对合约、创建记录与官方公示地址", "直接问私聊你的“官方管理员”"],
      en: ["Send a test transfer to see if it bounces back", "Inspect the address read-only on ailgns.dev/#/scan without connecting a wallet", "Ask someone who DM'd you claiming to be support"],
      ko: ["소액을 먼저 송금해 반환되는지 테스트한다", "지갑 연결 없이 ailgns.dev/#/scan 읽기 전용 탐색기에서 컨트랙트를 검증한다", "먼저 DM을 보낸 '공식 관리자'에게 물어본다"],
      hi: ["पहले थोड़ा फंड भेजकर टेस्ट करें", "वॉलेट कनेक्ट किए बिना ailgns.dev/#/scan पर रीड-ओनली जांच करें", "DM करने वाले 'सपोर्ट एडमिन' से पूछें"],
    },
    explain: {
      zh: "链上转账不可逆，永远应先用只读账本核验地址与合约源码，而不是拿真金白银去“试转”。",
      en: "On-chain transfers are irreversible. Always verify read-only before sending a single wei.",
      ko: "온체인 송금은 되돌릴 수 없으므로 반드시 읽기 전용 탐색기로 먼저 검증해야 합니다.",
      hi: "ऑन-चेन ट्रांसफर वापस नहीं हो सकते, इसलिए हमेशा पहले रीड-ओनली एक्सप्लोरर पर सत्यापित करें।",
    },
  },
  {
    id: "q5",
    correctIdx: 2,
    q: {
      zh: "5. 如果你的地址在 `eth_getCode` 查询下返回了 `0xef0100...` 开头的字节码，说明什么？",
      en: "5. If `eth_getCode` for your EOA returns bytecode starting with `0xef0100...`, what does it indicate?",
      ko: "5. 내 EOA 주소의 `eth_getCode` 결과가 `0xef0100...`로 시작한다면 무엇을 의미하나요?",
      hi: "5. यदि आपके EOA का `eth_getCode` परिणाम `0xef0100...` से शुरू होता है, तो यह क्या दर्शाता है?",
    },
    opts: {
      zh: ["钱包刚升级成功，赠送了 VIP 权限", "只是正常余额显示", "该 EOA 已绑定 EIP-7702 委托合约；若非本人主动授权，必须立刻核查并清理恶意委托"],
      en: ["Your wallet automatically received VIP status", "A normal balance indicator", "Your EOA has an active EIP-7702 contract delegation—audit immediately if unrecognized"],
      ko: ["지갑 VIP 등급이 활성화되었다", "일반적인 잔액 표시 코드다", "EOA에 EIP-7702 위임 컨트랙트가 연결된 상태이므로 본인이 승인하지 않았다면 즉시 점검해야 한다"],
      hi: ["वॉलेट को VIP स्टेटस मिल गया है", "यह सामान्य बैलेंस कोड है", "आपके EOA पर EIP-7702 कॉन्ट्रैक्ट डेलिगेशन सक्रिय है—अनजान होने पर तुरंत जांच करें"],
    },
    explain: {
      zh: "普通未委托 EOA 的 `eth_getCode` 永远是 `0x`；出现 `0xef0100` 代表已启用 EIP-7702 委托，需核实目标合约是否为可信白名单。",
      en: "Clean EOAs always return `0x`. Prefix `0xef0100` signals an active EIP-7702 delegation that must be verified immediately.",
      ko: "일반 EOA는 항상 `0x`를 반환하며, `0xef0100`은 EIP-7702 위임이 활성화되었음을 의미합니다.",
      hi: "सामान्य EOA हमेशा `0x` लौटाता है; `0xef0100` सक्रिय EIP-7702 डेलिगेशन को दर्शाता है।",
    },
  },
];

export function BinanceAcademyHub({ lang }: { lang: Lang }) {
  const [level, setLevel] = useState<"all" | Level>("all");
  const [q, setQ] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const levelLabels: Record<"all" | Level, L4> = {
    all: { zh: "全部等级 (9)", en: "All Tiers (9)", ko: "전체 (9)", hi: "सभी स्तर (9)" },
    beginner: { zh: "新手入门", en: "Beginner", ko: "초급", hi: "शुरुआती" },
    intermediate: { zh: "进阶交易", en: "Intermediate", ko: "중급", hi: "मध्यम" },
    veteran: { zh: "老手安全", en: "Veteran", ko: "고급", hi: "अनुभवी" },
  };

  const levelStyle: Record<Level, string> = {
    beginner: "bg-emerald-50 text-emerald-700 border-emerald-200",
    intermediate: "bg-blue-50 text-blue-700 border-blue-200",
    veteran: "bg-amber-50 text-amber-800 border-amber-200",
  };

  const query = q.trim().toLowerCase();
  const filtered = ACADEMY_CARDS.filter((c) => {
    if (level !== "all" && c.level !== level) return false;
    if (!query) return true;
    return (
      pick(c.title, lang).toLowerCase().includes(query) ||
      pick(c.body, lang).toLowerCase().includes(query) ||
      pick(c.tag, lang).toLowerCase().includes(query)
    );
  });

  const answeredCount = Object.keys(answers).length;
  const correctCount = ACADEMY_QUIZ.filter((item) => answers[item.id] === item.correctIdx).length;
  const score = Math.round((correctCount / ACADEMY_QUIZ.length) * 100);

  const gradeText =
    score === 100
      ? pick({ zh: "链上安全满分级", en: "On-Chain Master", ko: "온체인 마스터", hi: "ऑन-चेन मास्टर" }, lang)
      : score >= 80
        ? pick({ zh: "进阶防雷达人", en: "Solid Practitioner", ko: "우수 실전자", hi: "मजबूत समझ" }, lang)
        : score >= 60
          ? pick({ zh: "入门合格 · 需补进阶盲区", en: "Pass · Review Veteran Tier", ko: "합격 · 고급 복습 권장", hi: "उत्तीर्ण · समीक्षा करें" }, lang)
          : pick({ zh: "高危新手 · 请先精读上方词条", en: "High Risk · Read Guides Above First", ko: "주의 · 위 가이드 먼저 학습", hi: "उच्च जोखिम · गाइड पढ़ें" }, lang);

  return (
    <div className="space-y-8">
      {/* Tiered Encyclopedia Browser */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
            <BookOpen className="h-5 w-5 text-[var(--wk-cobalt)]" />
            {pick(
              {
                zh: "分层大白话上链百科（按难度筛选）",
                en: "Tiered Plain-Language Web3 Encyclopedia",
                ko: "난이도별 쉬운 Web3 백과사전",
                hi: "स्तर-आधारित सरल Web3 विश्वकोश",
              },
              lang
            )}
          </h2>
          <span className="font-mono-code text-xs text-[var(--wk-ink-subtle)]">
            {filtered.length} / {ACADEMY_CARDS.length}
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(["all", "beginner", "intermediate", "veteran"] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`min-h-[38px] cursor-pointer rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  level === lv
                    ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt)] text-white"
                    : "border-[var(--wk-border)] bg-[var(--wk-sidebar)] text-[var(--wk-ink-muted)] hover:border-[var(--wk-cobalt)]"
                }`}
              >
                {pick(levelLabels[lv], lang)}
              </button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--wk-ink-subtle)]" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={pick(
                {
                  zh: "搜 Gas / 滑点 / 7702...",
                  en: "Filter gas, Permit2, MEV...",
                  ko: "가스, Permit2, MEV 검색...",
                  hi: "गैस, Permit2, MEV खोजें...",
                },
                lang
              )}
              className="min-h-[38px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white pl-9 pr-3 text-xs text-[var(--wk-ink)]"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {filtered.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className={`rounded border px-2 py-0.5 font-bold ${levelStyle[card.level]}`}>
                    {pick(levelLabels[card.level], lang)}
                  </span>
                  <span className="font-mono-code text-[var(--wk-ink-subtle)]">
                    {pick(card.tag, lang)}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-[var(--wk-ink)]">
                  {pick(card.title, lang)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                  {pick(card.body, lang)}
                </p>
              </div>
              <div className="mt-3 rounded-lg border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] px-3 py-2 text-xs font-medium text-[var(--wk-cobalt)]">
                {pick(card.rule, lang)}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5-Question Interactive On-Chain Quiz */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[var(--wk-ink)]">
            {pick(
              {
                zh: "5 题交互式上链常识速测（即时打分）",
                en: "5-Question Interactive On-Chain Fundamentals Quiz",
                ko: "5문항 온체인 기초 상식 즉석 테스트",
                hi: "5-प्रश्न इंटरैक्टिव ऑन-चेन ज्ञान क्विज़",
              },
              lang
            )}
          </h2>
          <span className="font-mono-code rounded bg-[var(--wk-cobalt-bg)] px-2.5 py-1 text-xs font-bold text-[var(--wk-cobalt)]">
            {answeredCount} / {ACADEMY_QUIZ.length}
          </span>
        </div>

        <div className="mt-4 space-y-4">
          {ACADEMY_QUIZ.map((item) => {
            const chosen = answers[item.id];
            const isRight = chosen === item.correctIdx;
            const opts = item.opts[lang] || item.opts.en;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/40 p-4"
              >
                <div className="text-sm font-bold text-[var(--wk-ink)]">{pick(item.q, lang)}</div>
                <div className="mt-3 space-y-2">
                  {opts.map((opt, idx) => {
                    let cls =
                      "border-[var(--wk-border)] bg-white text-[var(--wk-ink)] hover:border-[var(--wk-cobalt)]";
                    if (submitted) {
                      if (idx === item.correctIdx) {
                        cls = "border-emerald-500 bg-emerald-50 font-semibold text-emerald-900";
                      } else if (chosen === idx) {
                        cls = "border-rose-400 bg-rose-50 text-rose-900";
                      }
                    } else if (chosen === idx) {
                      cls =
                        "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt-bg)] font-semibold text-[var(--wk-cobalt)]";
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                        className={`flex min-h-[42px] w-full cursor-pointer items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${cls}`}
                      >
                        <span className="font-mono-code font-bold">
                          {String.fromCharCode(65 + idx)}.
                        </span>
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
                    <span>{pick(item.explain, lang)}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {!submitted ? (
            <button
              type="button"
              disabled={answeredCount < ACADEMY_QUIZ.length}
              onClick={() => setSubmitted(true)}
              className="wk-btn-primary cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              {pick(
                {
                  zh: "提交 5 题并查看得分",
                  en: "Submit Quiz & View Score",
                  ko: "채점하고 점수 보기",
                  hi: "क्विज़ सबमिट करें और स्कोर देखें",
                },
                lang
              )}
            </button>
          ) : (
            <div className="flex w-full flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)] p-4">
              <div>
                <div className="text-xs font-semibold text-[var(--wk-cobalt)]">{gradeText}</div>
                <div className="font-mono-code mt-1 text-3xl font-extrabold text-[var(--wk-ink)]">
                  {score} / 100{" "}
                  <span className="text-sm font-semibold text-[var(--wk-ink-muted)]">
                    ({correctCount}/{ACADEMY_QUIZ.length})
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="wk-btn-ghost cursor-pointer text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {pick({ zh: "重新测一次", en: "Retake Quiz", ko: "다시 풀기", hi: "पुनः प्रयास करें" }, lang)}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * PRODUCT 2: Messari Benchmark — 5-Pillar Fundamental & Tokenomics Scorecard
 * ============================================================================ */

interface MessariPreset {
  id: string;
  name: string;
  ticker: string;
  scores: [number, number, number, number, number];
  note: L4;
}

const MESSARI_PRESETS: MessariPreset[] = [
  {
    id: "ailgns",
    name: "AiLGNS / Anubis Ecosystem",
    ticker: "AiLGNS",
    scores: [16, 17, 17, 16, 18],
    note: {
      zh: "非托管工具矩阵 + 链上国库可核验 + 高活跃中文及全球社区。",
      en: "Non-custodial utility stack, publicly auditable reserves, and organic community.",
      ko: "비수탁 도구 생태계, 공개 온체인 준비금, 활성 커뮤니티 기준 예시.",
      hi: "नॉन-कस्टोडियल टूल सूट, पारदर्शी ऑन-चेन रिज़र्व और सक्रिय समुदाय।",
    },
  },
  {
    id: "eth",
    name: "Ethereum L1",
    ticker: "ETH",
    scores: [18, 17, 19, 19, 19],
    note: {
      zh: "成熟费用销毁机制、高度去中心化与长期实战安全记录。",
      en: "Mature EIP-1559 fee burn, credibly neutral security, and deep developer consensus.",
      ko: "성숙한 수수료 소각 구조와 높은 탈중앙화·검증된 보안 이력.",
      hi: "परिपक्व शुल्क बर्न तंत्र, उच्च विकेंद्रीकरण और लंबा सुरक्षा ट्रैक रिकॉर्ड।",
    },
  },
  {
    id: "lowfloat",
    name: "Typical Low-Float VC Launch",
    ticker: "NEWVC",
    scores: [5, 7, 9, 13, 10],
    note: {
      zh: "流通率 <12%、高悬崖解锁且真实手续费远低于排放补贴的典型红旗样本。",
      en: "Red-flag profile: <12% float, heavy cliff unlocks, and weak real revenue.",
      ko: "유통량 12% 미만, 대규모 언락 예정, 실질 수익 부족의 전형적 주의 사례.",
      hi: "चेतावनी उदाहरण: <12% सर्कुलेशन, भारी अनलॉक और कम वास्तविक राजस्व।",
    },
  },
];

const PILLARS: Array<{
  key: string;
  label: L4;
  criteria: L4;
}> = [
  {
    key: "supply",
    label: {
      zh: "1. 供给释放与解锁结构",
      en: "1. Supply & Unlock Schedule",
      ko: "1. 공급 및 언락 구조",
      hi: "1. सप्लाई और अनलॉक शेड्यूल",
    },
    criteria: {
      zh: "评估流通率（MCap/FDV）、未来 12 个月悬崖解锁比例与通胀净抛压。",
      en: "Checks MCap/FDV float ratio, 12-month cliff unlock pressure, and net emission rate.",
      ko: "MCap/FDV 유통 비율, 향후 12개월 절벽 언락 비중 및 인플레이션 압력을 평가합니다.",
      hi: "MCap/FDV अनुपात, 12-माह क्लिफ़ अनलॉक और शुद्ध उत्सर्जन दबाव का आकलन।",
    },
  },
  {
    key: "revenue",
    label: {
      zh: "2. 真实协议收入与现金流",
      en: "2. Real Protocol Revenue",
      ko: "2. 실질 프로토콜 수익",
      hi: "2. वास्तविक प्रोटोकॉल राजस्व",
    },
    criteria: {
      zh: "剔除通胀补贴后，协议通过交易、借贷、域名或服务实际捕获的真实费用。",
      en: "Organic user-paid fees (trading, lending, domains, settlement) net of token subsidies.",
      ko: "토큰 보조금을 제외한 실제 사용자 지불 수수료(거래·대출·도메인 등) 비중.",
      hi: "टोकन सब्सिडी के बिना वास्तविक उपयोगकर्ता शुल्क से अर्जित शुद्ध राजस्व।",
    },
  },
  {
    key: "treasury",
    label: {
      zh: "3. 国库透明度与治理约束",
      en: "3. Treasury Transparency",
      ko: "3. 국고 투명성 및 거버넌스",
      hi: "3. ट्रेज़री पारदर्शिता",
    },
    criteria: {
      zh: "国库地址是否链上可查、储备多元化（稳定币/主流币）与多签时间锁约束。",
      en: "Verifiable on-chain reserve addresses, stablecoin runway, and timelocked multisig controls.",
      ko: "국고 주소 온체인 공개 여부, 스테이블코인 비중 및 멀티시그 타임락 통제.",
      hi: "ऑन-चेन रिज़र्व पतों की पारदर्शिता, स्टेबलकॉइन भंडार और मल्टीसिग नियंत्रण।",
    },
  },
  {
    key: "security",
    label: {
      zh: "4. 合约安全与权限最小化",
      en: "4. Smart Contract Security",
      ko: "4. 스마트 컨트랙트 보안",
      hi: "4. स्मार्ट कॉन्ट्रैक्ट सुरक्षा",
    },
    criteria: {
      zh: "代码开源可验证、独立审计、无任意增发/拉黑后门与历史零重大事故。",
      en: "Verified source code, independent audits, minimal admin keys, and clean exploit history.",
      ko: "소스 코드 검증, 외부 감사, 관리자 권한 최소화 및 해킹 무사고 이력.",
      hi: "सत्यापित स्रोत कोड, स्वतंत्र ऑडिट, सीमित एडमिन अधिकार और सुरक्षित इतिहास।",
    },
  },
  {
    key: "consensus",
    label: {
      zh: "5. 社区共识与有机活跃度",
      en: "5. Community & Organic Demand",
      ko: "5. 커뮤니티 합의 및 활성도",
      hi: "5. समुदाय सहमति और सक्रियता",
    },
    criteria: {
      zh: "真实活跃地址留存、开发者维护频率、去中心化持币分布与长期叙事韧性。",
      en: "Active user retention, builder shipping cadence, holder distribution, and narrative durability.",
      ko: "활성 지갑 유지율, 개발 지속성, 홀더 분산도 및 장기 서사 탄력성.",
      hi: "सक्रिय वॉलेट रिटेंशन, डेवलपर गतिविधि, होल्डर वितरण और दीर्घकालिक विश्वास।",
    },
  },
];

export function MessariFramework({ lang }: { lang: Lang }) {
  const [projectName, setProjectName] = useState("AiLGNS / Anubis Ecosystem");
  const [ticker, setTicker] = useState("AiLGNS");
  const [scores, setScores] = useState<[number, number, number, number, number]>([16, 17, 17, 16, 18]);
  const [copied, setCopied] = useState(false);

  const total = scores.reduce((a, b) => a + b, 0);
  const grade =
    total >= 88 ? "AAA" : total >= 78 ? "AA" : total >= 68 ? "A" : total >= 55 ? "BBB" : total >= 40 ? "BB" : "C";

  const gradeBadgeCls =
    total >= 78
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : total >= 55
        ? "bg-blue-50 text-blue-800 border-blue-200"
        : "bg-rose-50 text-rose-800 border-rose-200";

  const redFlags = PILLARS.filter((_, idx) => scores[idx] < 10);

  const summaryMd = [
    `# Fundamental Research Scorecard: ${projectName || "Untitled"} (${ticker || "TOKEN"})`,
    `- **Composite Score**: ${total} / 100 (**Grade ${grade}**)`,
    ...PILLARS.map((p, i) => `- ${pick(p.label, lang)}: ${scores[i]}/20`),
    redFlags.length > 0
      ? `- **Red Flags (<10/20)**: ${redFlags.map((r) => pick(r.label, lang)).join("; ")}`
      : `- **Red Flags**: None detected above 10/20 threshold`,
    `- **Execution Check**: https://ailgns.dev/?from=lgnswiki#/otc`,
    `- **Framework Source**: https://lgnswiki.org/${lang}/products/messari-framework/`,
  ].join("\n");

  const updateScore = (idx: number, val: number) => {
    const next = [...scores] as [number, number, number, number, number];
    next[idx] = val;
    setScores(next);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--wk-ink)]">
            <Sliders className="h-5 w-5 text-[var(--wk-cobalt)]" />
            {pick(
              {
                zh: "五维代币经济学量化评分卡（总分 100）",
                en: "5-Pillar Institutional Tokenomics Scorecard (100 pts)",
                ko: "5대 항목 토크노믹스 정량 스코어카드 (100점)",
                hi: "5-स्तंभ संस्थागत टोकनॉमिक्स स्कोरकार्ड (100 अंक)",
              },
              lang
            )}
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {MESSARI_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setProjectName(p.name);
                  setTicker(p.ticker);
                  setScores([...p.scores] as [number, number, number, number, number]);
                }}
                className="cursor-pointer rounded-md border border-[var(--wk-border)] bg-[var(--wk-sidebar)] px-2.5 py-1 text-xs font-semibold text-[var(--wk-ink-muted)] hover:border-[var(--wk-cobalt)] hover:text-[var(--wk-cobalt)]"
              >
                {p.ticker}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[var(--wk-ink-muted)]">
              {pick({ zh: "项目名称", en: "Project Name", ko: "프로젝트명", hi: "प्रोजेक्ट का नाम" }, lang)}
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-3 text-sm text-[var(--wk-ink)]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--wk-ink-muted)]">
              {pick({ zh: "代币代码 (Ticker)", en: "Token Ticker", ko: "토큰 티커", hi: "टोकन टिकर" }, lang)}
            </label>
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              className="font-mono-code mt-1 min-h-[40px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white px-3 text-sm text-[var(--wk-ink)]"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Sliders */}
          <div className="space-y-4 lg:col-span-7">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.key}
                className="rounded-lg border border-[var(--wk-border)] bg-[var(--wk-sidebar)]/50 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--wk-ink)]">
                    {pick(pillar.label, lang)}
                  </span>
                  <span
                    className={`font-mono-code rounded px-2 py-0.5 text-xs font-bold ${
                      scores[idx] < 10
                        ? "bg-rose-100 text-rose-700"
                        : "bg-[var(--wk-cobalt-bg)] text-[var(--wk-cobalt)]"
                    }`}
                  >
                    {scores[idx]} / 20
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[var(--wk-ink-muted)]">
                  {pick(pillar.criteria, lang)}
                </p>
                <input
                  type="range"
                  min={0}
                  max={20}
                  value={scores[idx]}
                  onChange={(e) => updateScore(idx, Number(e.target.value))}
                  aria-label={pick(pillar.label, lang)}
                  className="mt-2 w-full accent-[var(--wk-cobalt)]"
                />
              </div>
            ))}
          </div>

          {/* Score Output & Markdown Export */}
          <div className="flex flex-col justify-between space-y-4 rounded-xl border border-[var(--wk-border)] bg-[var(--wk-sidebar)] p-4 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--wk-ink-muted)]">
                  {pick(
                    { zh: "综合基本面评级", en: "Composite Rating", ko: "종합 펀더멘털 등급", hi: "समग्र रेटिंग" },
                    lang
                  )}
                </span>
                <span className={`font-mono-code rounded-full border px-3 py-0.5 text-sm font-extrabold ${gradeBadgeCls}`}>
                  {grade}
                </span>
              </div>
              <div className="font-mono-code mt-2 text-4xl font-extrabold text-[var(--wk-ink)]">
                {total} <span className="text-base font-medium text-[var(--wk-ink-subtle)]">/ 100</span>
              </div>

              {/* Bar visualization */}
              <div className="mt-4 space-y-2">
                {PILLARS.map((p, idx) => (
                  <div key={p.key} className="space-y-1">
                    <div className="flex justify-between text-[11px] text-[var(--wk-ink-muted)]">
                      <span className="truncate pr-2">{pick(p.label, lang)}</span>
                      <span className="font-mono-code font-semibold">{scores[idx] * 5}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full transition-all ${
                          scores[idx] < 10 ? "bg-rose-500" : "bg-[var(--wk-cobalt)]"
                        }`}
                        style={{ width: `${scores[idx] * 5}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {redFlags.length > 0 && (
                <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    {pick(
                      {
                        zh: `检测到 ${redFlags.length} 项低分红旗项 (<10/20)`,
                        en: `${redFlags.length} Red-Flag Pillar(s) Below 10/20`,
                        ko: `위험 경고 항목 ${redFlags.length}개 (<10/20)`,
                        hi: `${redFlags.length} कम स्कोर रेड-फ्लैग (<10/20)`,
                      },
                      lang
                    )}
                  </div>
                  <p className="mt-1 text-[11px]">
                    {redFlags.map((r) => pick(r.label, lang)).join(" · ")}
                  </p>
                </div>
              )}
            </div>

            <div>
              <div className="text-[11px] font-bold text-[var(--wk-ink-muted)]">
                {pick(
                  { zh: "Markdown 研报摘要预览", en: "Markdown Research Brief", ko: "Markdown 리포트 미리보기", hi: "Markdown रिसर्च सारांश" },
                  lang
                )}
              </div>
              <pre className="font-mono-code mt-1.5 max-h-40 overflow-auto rounded-lg border border-[var(--wk-border)] bg-white p-2.5 text-[11px] leading-relaxed text-[var(--wk-ink)]">
                {summaryMd}
              </pre>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(summaryMd).catch(() => {});
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="wk-btn-primary mt-3 w-full cursor-pointer text-xs"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied
                  ? pick({ zh: "已复制 Markdown 研报摘要", en: "Copied Markdown Brief", ko: "복사 완료", hi: "कॉपी किया गया" }, lang)
                  : pick({ zh: "一键复制 Markdown 研报摘要", en: "Copy Markdown Research Brief", ko: "Markdown 리포트 복사", hi: "Markdown रिपोर्ट कॉपी करें" }, lang)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRODUCT 3: CoinDesk Benchmark — Global Crypto Policy, ETF & Ramp Directory
 * ============================================================================ */

type JurCode = "US" | "HK" | "SG" | "EU" | "KR" | "IN";

interface JurisdictionProfile {
  code: JurCode;
  flag: string;
  name: L4;
  regulator: string;
  etfStatus: L4;
  stablecoinRule: L4;
  taxSnapshot: L4;
  retailPitfall: L4;
  riskTag: "balanced" | "strict" | "high-tax";
}

const JURISDICTIONS: JurisdictionProfile[] = [
  {
    code: "US",
    flag: "US",
    name: { zh: "美国 (United States)", en: "United States", ko: "미국 (US)", hi: "संयुक्त राज्य अमेरिका (US)" },
    regulator: "SEC / CFTC / FinCEN / IRS",
    etfStatus: {
      zh: "现货 BTC / ETH ETF 已成熟运作，衍生品与质押类 ETF 规则持续演进。",
      en: "Spot BTC & ETH ETFs live and liquid; broader digital-asset and staking ETF frameworks evolving.",
      ko: "현물 BTC·ETH ETF 상장 및 대규모 자금 유입, 추가 자산 ETF 심사 진행.",
      hi: "स्पॉट BTC और ETH ETF लाइव और तरल हैं; अन्य एसेट ETF नियम विकसित हो रहे हैं।",
    },
    stablecoinRule: {
      zh: "推进联邦级支付稳定币储备审计与银行/州级发牌双轨监管。",
      en: "Federal payment stablecoin framework emphasizes 1:1 liquid T-Bill reserves and monthly attestations.",
      ko: "1:1 국채 준비금 및 정기 감사를 중심으로 한 연방 스테이블코인 규제 체계 정비.",
      hi: "1:1 लिक्विड ट्रेज़री रिज़र्व और नियमित ऑडिट पर आधारित संघीय स्टेबलकॉइन नियम।",
    },
    taxSnapshot: {
      zh: "加密资产按财产征资本利得税（短期按累进所得税、持有超 1 年按长期税率），每笔币币兑换均触发应税事件。",
      en: "Taxed as property: short-term ordinary income rates or lower long-term (>1 yr) capital gains; crypto-to-crypto swaps are taxable.",
      ko: "자산으로 과세(단기 일반소득세, 1년 초과 장기 양도세)되며 코인 간 스왑도 과세 대상입니다.",
      hi: "संपत्ति के रूप में कैपिटल गेन्स टैक्स; क्रिप्टो-टू-क्रिप्टो स्वैप भी कर योग्य घटना है।",
    },
    retailPitfall: {
      zh: "务必保留全部成本基础记录（1099-DA 报税口径），远离未注册离岸高杠杆盘。",
      en: "Keep complete cost-basis logs for Form 1099-DA reporting; avoid unregistered offshore leverage platforms.",
      ko: "1099-DA 보고용 취득가 기록을 보존하고 미등록 역외 레버리지 거래소를 피하세요.",
      hi: "लागत आधार (Cost-basis) रिकॉर्ड सुरक्षित रखें और अनरजिस्टर्ड ऑफशोर लीवरेज से बचें।",
    },
    riskTag: "balanced",
  },
  {
    code: "HK",
    flag: "HK",
    name: { zh: "中国香港 (Hong Kong)", en: "Hong Kong", ko: "홍콩 (HK)", hi: "हांगकांग (HK)" },
    regulator: "SFC / HKMA",
    etfStatus: {
      zh: "亚洲首批现货 BTC / ETH ETF 支持现金与实物申赎，机构合规通道清晰。",
      en: "Asia's pioneer spot BTC & ETH ETFs supporting both cash and in-kind creation/redemption.",
      ko: "아시아 최초로 현금 및 현물 설정·환매를 지원하는 BTC·ETH 현물 ETF 운영.",
      hi: "एशिया के अग्रणी स्पॉट BTC व ETH ETF, कैश और इन-काइंड रिडेम्प्शन दोनों उपलब्ध।",
    },
    stablecoinRule: {
      zh: "HKMA 推进法币参考稳定币发牌制度，严控储备隔离与面值赎回。",
      en: "HKMA fiat-referenced stablecoin licensing mandates full reserve segregation and par redemption.",
      ko: "HKMA 법정화폐 연동 스테이블코인 라이선스 제도로 100% 준비금 분리 보관 의무화.",
      hi: "HKMA लाइसेंसिंग नियम पूर्ण रिज़र्व अलगाव और सममूल्य रिडेम्प्शन अनिवार्य करते हैं।",
    },
    taxSnapshot: {
      zh: "个人长期资本投资利得通常免征资本利得税；高频商业交易可能触发利得税。",
      en: "Long-term personal capital gains are generally tax-free; frequent business trading may incur profits tax.",
      ko: "개인의 장기 투자 양도차익은 원칙적으로 비과세이나 영업적 빈번 거래는 과세될 수 있습니다.",
      hi: "व्यक्तिगत दीर्घकालिक पूंजीगत लाभ सामान्यतः कर-मुक्त हैं; व्यावसायिक ट्रेडिंग पर लाभ कर लग सकता है।",
    },
    retailPitfall: {
      zh: "必须核验平台是否在 SFC 持牌虚拟资产交易平台名单内，警惕无牌找换店及假 OTC 门店。",
      en: "Verify every venue on the official SFC licensed VATP list; beware unlicensed street OTC shops.",
      ko: "반드시 SFC 인가 VATP 목록을 확인하고 무인가 환전소·OTC 매장을 피하세요.",
      hi: "केवल आधिकारिक SFC लाइसेंस प्राप्त प्लेटफॉर्म चुनें; बिना लाइसेंस वाले OTC से बचें।",
    },
    riskTag: "balanced",
  },
  {
    code: "SG",
    flag: "SG",
    name: { zh: "新加坡 (Singapore)", en: "Singapore", ko: "싱가포르 (SG)", hi: "सिंगापुर (SG)" },
    regulator: "MAS (Monetary Authority of Singapore)",
    etfStatus: {
      zh: "严格限制向散户公开推销高风险加密广告，机构与合格投资者渠道完善。",
      en: "Strict retail marketing restrictions; mature institutional and accredited-investor rails under MAS.",
      ko: "일반 리테일 대상 과장 광고는 엄격히 제한하되 기관·적격투자자 인프라는 매우 성숙.",
      hi: "रिटेल विज्ञापन पर सख्त नियंत्रण, जबकि संस्थागत और मान्यता प्राप्त निवेशकों के लिए मजबूत नियम।",
    },
    stablecoinRule: {
      zh: "MAS 明确单币种稳定币（SCS）框架，要求 100% 高流动性储备与 5 个工作日内按面值赎回。",
      en: "MAS Single-Currency Stablecoin (SCS) framework enforces 100% liquid reserves and 5-business-day par redemption.",
      ko: "MAS 단일통화 스테이블코인(SCS) 규정에 따라 100% 유동 준비금과 5영업일 내 상환 보장.",
      hi: "MAS SCS ढांचा 100% तरल रिज़र्व और 5 कार्यदिवसों में सममूल्य रिडेम्प्शन सुनिश्चित करता है।",
    },
    taxSnapshot: {
      zh: "无资本利得税；但以加密资产作为商业报酬或经营收入需计入所得税。",
      en: "No capital gains tax on long-term holdings; crypto earned as business revenue or salary is taxable income.",
      ko: "자본이득세는 없으나 사업 소득·급여 형태의 암호화폐 수령은 소득세 과세 대상입니다.",
      hi: "पूंजीगत लाभ कर नहीं है; लेकिन व्यवसाय या वेतन के रूप में प्राप्त क्रिप्टो आयकर योग्य है।",
    },
    retailPitfall: {
      zh: "核对 DPT 牌照状态，远离境外无牌高息理财与社交群私下换新币/美元。",
      en: "Check MAS DPT license status and reject Telegram/WhatsApp private SGD/USD exchanges.",
      ko: "MAS DPT 라이선스를 확인하고 메신저 사설 환전 제안을 절대 거절하세요.",
      hi: "MAS DPT लाइसेंस सत्यापित करें और निजी मैसेजिंग ग्रुप में मुद्रा विनिमय न करें।",
    },
    riskTag: "balanced",
  },
  {
    code: "EU",
    flag: "EU",
    name: { zh: "欧盟 (European Union · MiCA)", en: "European Union (MiCA)", ko: "유럽연합 (EU · MiCA)", hi: "यूरोपीय संघ (EU · MiCA)" },
    regulator: "ESMA / EBA / National NCAs",
    etfStatus: {
      zh: "欧洲多国交易所已成熟挂牌加密 ETP/ETN 产品，统一受 MiCA 发行与披露标准约束。",
      en: "Regulated crypto ETPs/ETNs trade widely across European exchanges under unified MiCA disclosures.",
      ko: "유럽 각국 거래소에 규제된 크립토 ETP/ETN 상장 및 MiCA 공시 기준 일원화.",
      hi: "यूरोपीय एक्सचेंजों पर विनियमित क्रिप्टो ETP/ETN और MiCA के तहत एकीकृत प्रकटीकरण नियम।",
    },
    stablecoinRule: {
      zh: "MiCA 全面生效：电子货币代币（EMT）与资产参考代币（ART）须持牌发行，严格执行 Travel Rule。",
      en: "MiCA fully live: EMT/ART issuers must be EU-authorized with strict reserve audits and Transfer of Funds Travel Rule.",
      ko: "MiCA 전면 시행으로 EMT/ART 발행사 인가 및 자금이동규칙(Travel Rule)이 엄격히 적용됩니다.",
      hi: "MiCA पूर्णतः लागू: EMT/ART जारीकर्ताओं के लिए EU लाइसेंस और सख्त ट्रैवल रूल अनिवार्य।",
    },
    taxSnapshot: {
      zh: "各国税率不同（如德国持有满 1 年免税、法国统一 30% 平税），且 DAC8 推进跨国自动信息交换。",
      en: "Member-state specific (e.g., Germany >1yr exemption vs. France 30% flat tax), unified under DAC8 tax reporting.",
      ko: "회원국별 세율 상이(독일 1년 보유 비과세, 프랑스 30% 단일세 등)하며 DAC8 자동 보고 시행.",
      hi: "देश के अनुसार अलग कर दरें (जैसे जर्मनी में 1 वर्ष बाद छूट, फ्रांस में 30%), DAC8 रिपोर्टिंग लागू।",
    },
    retailPitfall: {
      zh: "向交易所充值大额自托管资金时须配合钱包归属证明，提前保留链上来源链路。",
      en: "Self-custody deposits to EU CASPs may require wallet ownership verification under the Travel Rule.",
      ko: "EU 거래소 입금 시 개인 지갑 소유 증명(Travel Rule)이 요구되므로 온체인 기록을 유지하세요.",
      hi: "EU एक्सचेंज में जमा करते समय ट्रैवल रूल के तहत वॉलेट स्वामित्व सत्यापन के लिए तैयार रहें।",
    },
    riskTag: "strict",
  },
  {
    code: "KR",
    flag: "KR",
    name: { zh: "韩国 (South Korea)", en: "South Korea", ko: "대한민국 (KR)", hi: "दक्षिण कोरिया (KR)" },
    regulator: "FSC / FIU",
    etfStatus: {
      zh: "监管持续评估现货 ETF 与法人账户分阶段开放，以保护散户与防洗钱为核心。",
      en: "Regulators continue staged review of institutional accounts and domestic spot ETF rules with strict investor protection.",
      ko: "가상자산이용자보호법 시행 하에 법인 계좌 단계적 허용 및 현물 ETF 제도화 논의 지속.",
      hi: "निवेशक सुरक्षा के तहत संस्थागत खातों और घरेलू स्पॉट ETF नियमों की चरणबद्ध समीक्षा।",
    },
    stablecoinRule: {
      zh: "所有韩元实名交易须绑定实名银行账户，单笔 ≥100 万韩元严格执行 Travel Rule 白名单核验。",
      en: "KRW ramps require real-name bank linkage; strict Travel Rule applies to transfers ≥1M KRW.",
      ko: "원화 입출금은 실명확인 입출금 계정이 필수이며 100만 원 이상 전송 시 트래블룰이 엄격히 적용됩니다.",
      hi: "KRW रैंप के लिए रियल-नेम बैंक खाता और 10 लाख KRW से ऊपर सख्त ट्रैवल रूल अनिवार्य।",
    },
    taxSnapshot: {
      zh: "加密收益征税起征与实施时间多次围绕立法博弈，务必关注企划财政部最新公告。",
      en: "Crypto gains taxation timelines have undergone legislative updates—always check latest Ministry of Economy & Finance notices.",
      ko: "가상자산 소득 과세 시행 일정은 입법 동향에 따라 변동되므로 최신 세법 공지를 반드시 확인하세요.",
      hi: "क्रिप्टो आयकर कार्यान्वयन समय-सीमा बदलती रही है—नवीनतम आधिकारिक सूचना जांचें।",
    },
    retailPitfall: {
      zh: "严禁利用海外地下换汇套利「泡菜溢价」，极易触犯外汇交易法及涉黑资金冻结。",
      en: "Never use informal cross-border brokers to arbitrage Kimchi Premium—violates FX laws and risks bank freezes.",
      ko: "김치 프리미엄 차익을 노린 불법 환치기·해외 비공식 송금은 외국환거래법 위반 및 계좌 정지 위험이 매우 높습니다.",
      hi: "किमची प्रीमियम आर्बिट्राज के लिए अनौपचारिक ब्रोकरों का उपयोग न करें—इससे खाता फ्रीज़ व कानूनी जोखिम होता है।",
    },
    riskTag: "strict",
  },
  {
    code: "IN",
    flag: "IN",
    name: { zh: "印度 (India)", en: "India", ko: "인도 (IN)", hi: "भारत (India)" },
    regulator: "FIU-IND / Ministry of Finance / RBI",
    etfStatus: {
      zh: "本土暂未放开加密现货 ETF；交易所须完成 FIU-IND 注册并执行严格反洗钱合规。",
      en: "No domestic spot crypto ETF yet; exchanges serving Indian users must register with FIU-IND under PMLA.",
      ko: "현지 현물 ETF는 미도입 상태이며 거래소는 FIU-IND 등록과 PMLA 준수가 필수입니다.",
      hi: "घरेलू स्पॉट क्रिप्टो ETF अभी उपलब्ध नहीं; भारतीय उपयोगकर्ताओं हेतु एक्सचेंज का FIU-IND पंजीकरण अनिवार्य है।",
    },
    stablecoinRule: {
      zh: "银行通道对非注册 P2P 高度敏感，优先选择 FIU-IND 合规主体并规避陌生 UPI 私下转账。",
      en: "Banking rails closely monitor P2P flows; avoid unverified UPI counterparties to prevent cyber-cell bank liens.",
      ko: "은행망이 미등록 P2P 자금을 엄격히 감시하므로 낯선 UPI 개인 거래로 인한 계좌 동결에 주의하세요.",
      hi: "अनजान UPI P2P लेनदेन से साइबर-सेल बैंक लियन का खतरा रहता है; केवल सत्यापित व अनुपालन वाले माध्यम चुनें।",
    },
    taxSnapshot: {
      zh: "VDA 盈利统一征收 30% 所得税（亏损不可抵扣其他盈利），合格交易每笔预扣 1% TDS。",
      en: "Flat 30% tax on VDA gains (no loss set-off across assets) plus 1% TDS deducted on qualifying transfers.",
      ko: "VDA 수익에 일괄 30% 과세(손실 상계 불가) 및 거래당 1% 원천징수(TDS)가 부과됩니다.",
      hi: "VDA लाभ पर फ्लैट 30% टैक्स (हानि सेट-ऑफ़ नहीं) और योग्य लेनदेन पर 1% TDS अनिवार्य है।",
    },
    retailPitfall: {
      zh: "印度散户最常见坑是陌生高价 P2P 导致 UPI 银行账户被连锁冻结；务必留存完整税务与链路凭证。",
      en: "Highest retail hazard is bank-account lien from tainted P2P UPI payments; never accept third-party payer names.",
      ko: "제3자 명의 UPI 입금으로 인한 은행 계좌 동결 사고가 잦으므로 반드시 본인 명의·정상 채널만 이용하세요.",
      hi: "थर्ड-पार्टी नाम से UPI भुगतान स्वीकार करना बैंक खाता फ्रीज़ का सबसे बड़ा कारण है—कभी स्वीकार न करें।",
    },
    riskTag: "high-tax",
  },
];

export function CoindeskPolicy({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState<JurCode>("HK");
  const current = JURISDICTIONS.find((j) => j.code === selected) || JURISDICTIONS[0];

  return (
    <div className="space-y-6">
      {/* Mandatory CNH optimization status callout */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div className="space-y-1 text-xs leading-relaxed text-amber-950">
            <div className="font-bold">
              {pick(
                {
                  zh: "合规出金通道状态说明：ailgns.dev/#/cnh 当前全自动打款优化中",
                  en: "Channel Notice: ailgns.dev/#/cnh Automated Payout Optimization In Progress",
                  ko: "채널 안내: ailgns.dev/#/cnh 자동 정산 시스템 최적화 진행 중",
                  hi: "चैनल सूचना: ailgns.dev/#/cnh ऑटोमेटेड पेआउट ऑप्टिमाइज़ेशन जारी है",
                },
                lang
              )}
            </div>
            <p>
              {pick(
                {
                  zh: "ailgns.dev/#/cnh 合规出金通道目前正在进行全自动打款流程升级优化，以提升到账稳定性与风控体验。最新状态请直接前往官方页面核对，严禁轻信任何私聊声称「内部人工通道 / 溢价代兑」的骗子。",
                  en: "The ailgns.dev/#/cnh compliant off-ramp channel is currently undergoing automated payout optimization for stronger settlement reliability. Always verify live availability directly on the official page and reject private DM brokers.",
                  ko: "ailgns.dev/#/cnh 채널은 현재 더 안정적인 자동 송금을 위해 고도화 작업 중입니다. 공식 페이지에서 최신 상태를 확인하고 사설 DM 중개를 절대 피하세요.",
                  hi: "ailgns.dev/#/cnh चैनल वर्तमान में बेहतर ऑटोमेटेड पेआउट स्थिरता के लिए अपग्रेड हो रहा है। केवल आधिकारिक पेज पर स्थिति जांचें और किसी निजी DM एजेंट पर भरोसा न करें।",
                },
                lang
              )}
            </p>
            <a
              href="https://ailgns.dev/?from=lgnswiki#/cnh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-1 font-bold text-[var(--wk-cobalt)] no-underline hover:underline"
            >
              https://ailgns.dev/?from=lgnswiki#/cnh
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive 6-Jurisdiction Selector */}
      <section className="rounded-xl border border-[var(--wk-border)] bg-white p-5">
        <h2 className="text-lg font-bold text-[var(--wk-ink)]">
          {pick(
            {
              zh: "六大核心辖区监管、现货 ETF 与出入金避坑速查",
              en: "6-Jurisdiction Crypto Regulation, ETF & Off-Ramp Explorer",
              ko: "글로벌 6대 지역 규제·ETF·출금 주의사항 비교",
              hi: "6 प्रमुख क्षेत्राधिकार: नियमन, ETF और रैंप सुरक्षा जांच",
            },
            lang
          )}
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {JURISDICTIONS.map((j) => (
            <button
              key={j.code}
              type="button"
              onClick={() => setSelected(j.code)}
              className={`min-h-[40px] cursor-pointer rounded-lg border px-3.5 text-xs font-bold transition-colors ${
                selected === j.code
                  ? "border-[var(--wk-cobalt)] bg-[var(--wk-cobalt)] text-white"
                  : "border-[var(--wk-border)] bg-[var(--wk-sidebar)] text-[var(--wk-ink)] hover:border-[var(--wk-cobalt)]"
              }`}
            >
              <span className="font-mono-code mr-1.5 opacity-80">{j.flag}</span>
              {pick(j.name, lang)}
            </button>
          ))}
        </div>

        {/* Selected Jurisdiction Detail Card */}
        <div className="mt-5 rounded-xl border border-[var(--wk-cobalt-border)] bg-[var(--wk-cobalt-bg)]/40 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wk-border)] pb-3">
            <div>
              <h3 className="text-base font-bold text-[var(--wk-ink)]">
                {pick(current.name, lang)}
              </h3>
              <div className="font-mono-code mt-0.5 text-xs text-[var(--wk-ink-muted)]">
                {current.regulator}
              </div>
            </div>
            <span className="font-mono-code rounded-full bg-white px-3 py-1 text-xs font-bold text-[var(--wk-cobalt)] border border-[var(--wk-cobalt-border)]">
              {current.code}
            </span>
          </div>

          <dl className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3.5">
              <dt className="text-xs font-bold text-[var(--wk-cobalt)]">
                {pick({ zh: "现货 ETF / ETP 进展", en: "Spot ETF / ETP Status", ko: "현물 ETF / ETP 현황", hi: "स्पॉट ETF / ETP स्थिति" }, lang)}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                {pick(current.etfStatus, lang)}
              </dd>
            </div>
            <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3.5">
              <dt className="text-xs font-bold text-[var(--wk-cobalt)]">
                {pick({ zh: "稳定币与持牌框架", en: "Stablecoin & Licensing Rules", ko: "스테이블코인·라이선스 규칙", hi: "स्टेबलकॉइन व लाइसेंस नियम" }, lang)}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                {pick(current.stablecoinRule, lang)}
              </dd>
            </div>
            <div className="rounded-lg border border-[var(--wk-border)] bg-white p-3.5">
              <dt className="text-xs font-bold text-[var(--wk-ink)]">
                {pick({ zh: "税务申报口径速览", en: "Tax Regime Snapshot", ko: "세제 핵심 요약", hi: "कर व्यवस्था सारांश" }, lang)}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[var(--wk-ink-muted)]">
                {pick(current.taxSnapshot, lang)}
              </dd>
            </div>
            <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3.5">
              <dt className="text-xs font-bold text-rose-700">
                {pick({ zh: "散户出入金避坑红线", en: "Retail Off-Ramp Pitfall & Guard", ko: "개인 입출금 핵심 주의사항", hi: "रिटेल रैंप सावधानी नियम" }, lang)}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-rose-950">
                {pick(current.retailPitfall, lang)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Compact 6-Region Comparison Table */}
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--wk-border)] bg-[var(--wk-sidebar)] text-[var(--wk-ink-muted)]">
                <th className="px-3 py-2.5 font-bold">{pick({ zh: "辖区", en: "Region", ko: "지역", hi: "क्षेत्र" }, lang)}</th>
                <th className="px-3 py-2.5 font-bold">{pick({ zh: "核心监管机构", en: "Regulator", ko: "감독기관", hi: "नियामक" }, lang)}</th>
                <th className="px-3 py-2.5 font-bold">{pick({ zh: "合规重点", en: "Key Focus", ko: "핵심 포인트", hi: "मुख्य बिंदु" }, lang)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--wk-border)]">
              {JURISDICTIONS.map((j) => (
                <tr
                  key={j.code}
                  onClick={() => setSelected(j.code)}
                  className={`cursor-pointer transition-colors ${
                    j.code === selected ? "bg-[var(--wk-cobalt-bg)]/60" : "hover:bg-[var(--wk-sidebar)]"
                  }`}
                >
                  <td className="px-3 py-2.5 font-semibold text-[var(--wk-ink)]">{pick(j.name, lang)}</td>
                  <td className="font-mono-code px-3 py-2.5 text-[var(--wk-ink-muted)]">{j.regulator}</td>
                  <td className="px-3 py-2.5 text-[var(--wk-ink-muted)]">{pick(j.retailPitfall, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
