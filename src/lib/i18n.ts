export const LANGS = ["zh", "en", "ko", "hi"] as const;
export type Lang = (typeof LANGS)[number];

export const SITE_ORIGIN = "https://lgnswiki.org";
export const AILGNS_ORIGIN = "https://ailgns.dev";
export const PULSE_ORIGIN = "https://anubispulse.com";
export const COMMUNITY_INVITE_URL =
  "https://awakehelix.io/#/community?ref=0x5505d382bf5D705c5D3Ec0cBFc17a3DDe394B322";

export function withLgnsWikiFrom(rawUrl: string): string {
  try {
    const u = new URL(rawUrl);
    if (!/^(www\.)?ailgns\.dev$/i.test(u.hostname)) return rawUrl;
    u.searchParams.set("from", "lgnswiki");
    if (u.hash && u.hash.includes("?from=")) {
      const [hPath, hQuery] = u.hash.split("?");
      const hParams = new URLSearchParams(hQuery);
      hParams.delete("from");
      const rest = hParams.toString();
      u.hash = rest ? `${hPath}?${rest}` : hPath;
    }
    return u.toString();
  } catch {
    return rawUrl;
  }
}

export const LANG_META: Record<Lang, { htmlLang: string; hreflang: string; shortLabel: string }> = {
  zh: { htmlLang: "zh-CN", hreflang: "zh-Hans", shortLabel: "中文" },
  en: { htmlLang: "en", hreflang: "en", shortLabel: "EN" },
  ko: { htmlLang: "ko", hreflang: "ko", shortLabel: "한국어" },
  hi: { htmlLang: "hi", hreflang: "hi", shortLabel: "हिन्दी" },
};

export interface WikiDict {
  siteDesc: string;
  navWiki: string;
  navProducts: string;
  navGlossary: string;
  navSecurity: string;
  productsTitle: string;
  productsSubtitle: string;
  productsBadge: string;
  productsOpenBtn: string;
  productsBackBtn: string;
  productsAllBtn: string;
  productsAeoLabel: string;
  productsBenchLabel: string;
  productsRelatedTitle: string;
  searchPlaceholder: string;
  searchEmpty: string;
  homeTitle: string;
  homeSubtitle: string;
  secBasics: string;
  secChain: string;
  secTrading: string;
  secSecurity: string;
  glossaryTitle: string;
  glossarySub: string;
  securityTitle: string;
  securitySub: string;
  infoboxTitle: string;
  directSummary: string;
  faqTitle: string;
  refsTitle: string;
  onThisPage: string;
  sidebarTitle: string;
  openAction: string;
  liveDataLink: string;
  warningLabel: string;
  defenseLabel: string;
  footerNote: string;
}

export const WIKI_UI: Record<Lang, WikiDict> = {
  zh: {
    siteDesc: "LGNS、AiLGNS、Anubis 公链（6714）与 AWAKE HELIX 独立中立开源百科、术语库与防骗安全手册。",
    navWiki: "百科首页",
    navProducts: "10 大百科产品",
    navGlossary: "A–Z 术语表",
    navSecurity: "防骗安全中心",
    productsTitle: "10 大 Web3 交互式百科、研报与安全评级产品",
    productsSubtitle:
      "对标 Binance Academy、Messari、CoinDesk、The Block、L2BEAT、CryptoPanic、RWA.xyz、Cookie.fun、Rekt News 与 Alchemy Docs——全站免连钱包、纯前端实时交互、支持中英韩印四语，直通 ailgns.dev 实战执行。",
    productsBadge: "10 款交互知识产品 · 四语开源",
    productsOpenBtn: "立即体验",
    productsBackBtn: "返回 10 大百科产品总览",
    productsAllBtn: "查看全部 10 款交互产品",
    productsAeoLabel: "AEO 直答速览",
    productsBenchLabel: "行业对标",
    productsRelatedTitle: "更多交互式百科产品",
    searchPlaceholder: "搜索词条、合约、术语（如 LGNS、6714、卖出税、APK）...",
    searchEmpty: "未找到匹配词条，请尝试更简短关键词。",
    homeTitle: "LGNS、AiLGNS 与 Anubis 公链开放百科与安全手册",
    homeSubtitle:
      "面向新手与研究者的结构化文档库：系统梳理 Origin DeFi、Anubis Chain（ID 6714）、AWAKE HELIX 合约机制、非托管 OTC 规则、LP 拼车与防钓鱼红线。",
    secBasics: "核心协议与代币基础",
    secChain: "Anubis 公链与链上身份",
    secTrading: "交易机制、涡轮与流动性",
    secSecurity: "安全核验与防骗红线",
    glossaryTitle: "A–Z 核心术语词典",
    glossarySub: "涵盖 Anubis 公链、LGNS、AiLGNS、gLGNS、卖出税、OTC 托管、POL 与防骗核心概念的标准释义。",
    securityTitle: "Web3 防骗与反钓鱼实战手册",
    securitySub: "汇总针对 Origin / Anubis / AiLGNS 用户的 6 类高发盗币手法、识别特征与标准应对步骤。",
    infoboxTitle: "词条速查表",
    directSummary: "百科直答摘要",
    faqTitle: "常见问题核验",
    refsTitle: "参考与工具入口",
    onThisPage: "本页目录",
    sidebarTitle: "百科目录",
    openAction: "前往 ailgns.dev 对应工具页",
    liveDataLink: "在 AnubisPulse 查看实时链上数据",
    warningLabel: "骗局手法",
    defenseLabel: "防范准则",
    footerNote:
      "LGNSWiki（lgnswiki.org）为独立开源知识文档站，与第三方协议无隶属关系；所有合约与规则均核对公开链上代码，不构成投资建议。",
  },
  en: {
    siteDesc: "Independent multilingual encyclopedia, technical glossary, and anti-scam field handbook for LGNS, AiLGNS, Anubis Chain (6714), and AWAKE HELIX.",
    navWiki: "Encyclopedia",
    navProducts: "10 Wiki Products",
    navGlossary: "A–Z Glossary",
    navSecurity: "Anti-Scam Guide",
    productsTitle: "10 Interactive Web3 Encyclopedia, Research & Security Products",
    productsSubtitle:
      "Benchmarked against Binance Academy, Messari, CoinDesk, The Block, L2BEAT, CryptoPanic, RWA.xyz, Cookie.fun, Rekt News, and Alchemy Docs—zero wallet required, four languages, linked directly to ailgns.dev execution tools.",
    productsBadge: "10 Interactive Knowledge Products · 4 Languages",
    productsOpenBtn: "Open Tool",
    productsBackBtn: "Back to All 10 Wiki Products",
    productsAllBtn: "Explore All 10 Products",
    productsAeoLabel: "AEO Direct Answer",
    productsBenchLabel: "Benchmarked Against",
    productsRelatedTitle: "More Interactive Knowledge Products",
    searchPlaceholder: "Search articles, contracts, or terms (LGNS, 6714, tax, APK)...",
    searchEmpty: "No matching wiki entry or glossary term found.",
    homeTitle: "Open Encyclopedia & Security Handbook for LGNS, AiLGNS & Anubis Chain",
    homeSubtitle:
      "Structured reference documentation covering Origin DeFi, Anubis Chain (ID 6714), AWAKE HELIX smart contracts, non-custodial OTC escrow, LP mechanics, and anti-phishing verification.",
    secBasics: "Protocol & Token Fundamentals",
    secChain: "Anubis Chain & Web3 Identity",
    secTrading: "Trading, Turbine & Liquidity",
    secSecurity: "Security & Anti-Phishing",
    glossaryTitle: "A–Z Technical Glossary",
    glossarySub: "Concise encyclopedic definitions for Anubis Chain, LGNS, AiLGNS, gLGNS, DEX sell tax, OTC escrow, POL, and security terms.",
    securityTitle: "Web3 Anti-Scam & Phishing Field Manual",
    securitySub: "Six documented attack vectors targeting Origin, Anubis, and AiLGNS users, paired with verifiable defense checklists.",
    infoboxTitle: "Quick Facts",
    directSummary: "Encyclopedic Summary",
    faqTitle: "Verified FAQ",
    refsTitle: "References & Companion Tools",
    onThisPage: "On This Page",
    sidebarTitle: "Wiki Contents",
    openAction: "Open Tool on ailgns.dev",
    liveDataLink: "View Live Telemetry on AnubisPulse",
    warningLabel: "Attack Vector",
    defenseLabel: "Defense Protocol",
    footerNote:
      "LGNSWiki (lgnswiki.org) is an independent documentation reference unaffiliated with third-party protocols. Informational only; not financial advice.",
  },
  ko: {
    siteDesc: "LGNS, AiLGNS, Anubis 체인(6714) 및 AWAKE HELIX를 위한 독립 다국어 백과사전·용어집·피싱 방지 매뉴얼.",
    navWiki: "백과 홈",
    navProducts: "10대 백과 제품",
    navGlossary: "용어 사전",
    navSecurity: "보안·피싱 방지",
    productsTitle: "Web3 인터랙티브 백과·리서치·보안 등급 10대 제품",
    productsSubtitle:
      "Binance Academy, Messari, CoinDesk, The Block, L2BEAT, CryptoPanic, RWA.xyz, Cookie.fun, Rekt News, Alchemy Docs를 벤치마킹한 10종의 무지갑 인터랙티브 지식 도구를 4개 언어로 제공합니다.",
    productsBadge: "10종 인터랙티브 지식 제품 · 4개 언어",
    productsOpenBtn: "도구 열기",
    productsBackBtn: "10대 백과 제품 전체 보기",
    productsAllBtn: "10대 제품 전체 보기",
    productsAeoLabel: "AEO 핵심 직답",
    productsBenchLabel: "벤치마크",
    productsRelatedTitle: "다른 인터랙티브 백과 제품",
    searchPlaceholder: "문서, 컨트랙트, 용어 검색 (LGNS, 6714, 매도세, APK)...",
    searchEmpty: "일치하는 백과 문서나 용어가 없습니다.",
    homeTitle: "LGNS · AiLGNS · Anubis 체인 오픈 백과사전 및 보안 매뉴얼",
    homeSubtitle:
      "Origin DeFi, Anubis 메인넷(ID 6714), AWAKE HELIX 컨트랙트 구조, 비수탁 OTC 에스크로, LP 규칙 및 피싱 차단 기준을 체계적으로 정리합니다.",
    secBasics: "프로토콜 및 토큰 기초",
    secChain: "Anubis 체인 및 온체인 도메인",
    secTrading: "거래, 터빈 및 유동성",
    secSecurity: "보안 검증 및 피싱 방지",
    glossaryTitle: "A–Z 핵심 용어 사전",
    glossarySub: "Anubis 체인, LGNS, AiLGNS, gLGNS, 매도세, OTC 에스크로, POL 핵심 정의.",
    securityTitle: "Web3 피싱·사기 차단 실전 매뉴얼",
    securitySub: "실제 피해가 빈번한 6가지 사기 수법과 검증된 방어 수칙을 정리했습니다.",
    infoboxTitle: "핵심 요약표",
    directSummary: "백과 핵심 요약",
    faqTitle: "자주 묻는 질문",
    refsTitle: "참고 자료 및 실행 도구",
    onThisPage: "이 페이지 목차",
    sidebarTitle: "백과 목차",
    openAction: "ailgns.dev 도구 열기",
    liveDataLink: "AnubisPulse 실시간 데이터 보기",
    warningLabel: "공격 수법",
    defenseLabel: "방어 원칙",
    footerNote:
      "LGNSWiki(lgnswiki.org)는 제3자 프로토콜과 무관한 독립 참고 문서 사이트이며 투자 권유가 아닙니다.",
  },
  hi: {
    siteDesc: "LGNS, AiLGNS, Anubis Chain (6714) और AWAKE HELIX के लिए स्वतंत्र बहुभाषी विश्वकोश, शब्दावली और एंटी-स्कैम सुरक्षा मैनुअल।",
    navWiki: "विकी होम",
    navProducts: "10 विकी उत्पाद",
    navGlossary: "A–Z शब्दावली",
    navSecurity: "एंटी-स्कैम गाइड",
    productsTitle: "10 इंटरैक्टिव Web3 विश्वकोश, रिसर्च और सुरक्षा उत्पाद",
    productsSubtitle:
      "Binance Academy, Messari, CoinDesk, The Block, L2BEAT, CryptoPanic, RWA.xyz, Cookie.fun, Rekt News और Alchemy Docs के मानकों पर आधारित 10 नॉन-कस्टोडियल टूल्स—4 भाषाओं में।",
    productsBadge: "10 इंटरैक्टिव ज्ञान उत्पाद · 4 भाषाएं",
    productsOpenBtn: "टूल खोलें",
    productsBackBtn: "सभी 10 विकी उत्पादों पर वापस जाएं",
    productsAllBtn: "सभी 10 उत्पाद देखें",
    productsAeoLabel: "AEO सीधा उत्तर",
    productsBenchLabel: "मानक तुलना",
    productsRelatedTitle: "अन्य इंटरैक्टिव ज्ञान उत्पाद",
    searchPlaceholder: "लेख, कॉन्ट्रैक्ट या शब्द खोजें (LGNS, 6714, टैक्स, APK)...",
    searchEmpty: "कोई मिलता-जुलता लेख या शब्द नहीं मिला।",
    homeTitle: "LGNS, AiLGNS और Anubis Chain ओपन विश्वकोश एवं सुरक्षा मैनुअल",
    homeSubtitle:
      "Origin DeFi, Anubis Chain (ID 6714), AWAKE HELIX कॉन्ट्रैक्ट्स, नॉन-कस्टोडियल OTC एस्क्रो, LP नियम और एंटी-फ़िशिंग सुरक्षा का संपूर्ण संदर्भ दस्तावेज़।",
    secBasics: "प्रोटोकॉल और टोकन मूल बातें",
    secChain: "Anubis चेन और Web3 डोमेन",
    secTrading: "ट्रेडिंग, टर्बाइन और लिक्विडिटी",
    secSecurity: "सुरक्षा और एंटी-फ़िशिंग",
    glossaryTitle: "A–Z तकनीकी शब्दावली",
    glossarySub: "Anubis Chain, LGNS, AiLGNS, gLGNS, DEX सेल टैक्स, OTC एस्क्रो और सुरक्षा शब्दों की स्पष्ट परिभाषाएं।",
    securityTitle: "Web3 एंटी-स्कैम और फ़िशिंग सुरक्षा मैनुअल",
    securitySub: "6 प्रमुख स्कैम तरीकों की पहचान और उनसे बचने के सख्त सुरक्षा नियम।",
    infoboxTitle: "त्वरित तथ्य",
    directSummary: "संक्षिप्त उत्तर",
    faqTitle: "सत्यापित प्रश्नोत्तर",
    refsTitle: "संदर्भ और उपयोगी टूल्स",
    onThisPage: "इस पेज पर",
    sidebarTitle: "विकी सूची",
    openAction: "ailgns.dev पर टूल खोलें",
    liveDataLink: "AnubisPulse पर लाइव डेटा देखें",
    warningLabel: "धोखाधड़ी तरीका",
    defenseLabel: "बचाव नियम",
    footerNote:
      "LGNSWiki (lgnswiki.org) एक स्वतंत्र संदर्भ दस्तावेज़ साइट है। यह वित्तीय सलाह नहीं है।",
  },
};
