// LGNSWiki Edge Bot Observer — isolated to WIKI_KV

const AGENT_PATTERNS = [
  ["ChatGPT-User", "fetch", /ChatGPT-User/i],
  ["Perplexity-User", "fetch", /Perplexity-User/i],
  ["Claude-User", "fetch", /Claude-User/i],
  ["MistralAI-User", "fetch", /MistralAI-User/i],
  ["Meta-ExternalFetcher", "fetch", /Meta-ExternalFetcher/i],
  ["DuckAssistBot", "fetch", /DuckAssistBot/i],
  ["OAI-SearchBot", "ai_crawl", /OAI-SearchBot/i],
  ["PerplexityBot", "ai_crawl", /PerplexityBot/i],
  ["Claude-SearchBot", "ai_crawl", /Claude-SearchBot/i],
  ["Google-Extended", "ai_crawl", /Google-Extended/i],
  ["Applebot-Extended", "ai_crawl", /Applebot-Extended/i],
  ["YouBot", "ai_crawl", /YouBot/i],
  ["DeepSeekBot", "ai_crawl", /DeepSeek/i],
  ["Bytespider", "ai_crawl", /Bytespider/i],
  ["Meta-ExternalAgent", "ai_crawl", /Meta-ExternalAgent/i],
  ["GPTBot", "ai_train", /GPTBot/i],
  ["ClaudeBot", "ai_train", /ClaudeBot/i],
  ["CCBot", "ai_train", /CCBot/i],
  ["Amazonbot", "ai_train", /Amazonbot/i],
  ["Googlebot", "seo_crawl", /Googlebot|AdsBot-Google|Google-InspectionTool/i],
  ["Bingbot", "seo_crawl", /bingbot|msnbot|BingPreview/i],
  ["Baiduspider", "seo_crawl", /Baiduspider/i],
  ["ToutiaoSpider", "seo_crawl", /ToutiaoSpider/i],
  ["Sogou", "seo_crawl", /Sogou/i],
  ["360Spider", "seo_crawl", /360Spider|HaosouSpider/i],
  ["YandexBot", "seo_crawl", /YandexBot/i],
  ["DuckDuckBot", "seo_crawl", /DuckDuckBot/i],
  ["NaverBot", "seo_crawl", /Yeti|NaverBot/i],
  ["Applebot", "seo_crawl", /Applebot/i],
];

function matchCrawler(ua) {
  if (!ua) return null;
  for (let i = 0; i < AGENT_PATTERNS.length; i++) {
    if (AGENT_PATTERNS[i][2].test(ua)) {
      return { id: AGENT_PATTERNS[i][0], tier: AGENT_PATTERNS[i][1] };
    }
  }
  return null;
}

function dayStamp() {
  return new Date(Date.now() + 28800000).toISOString().slice(0, 10);
}

function bucketOf(text) {
  let acc = 0;
  for (let i = 0; i < text.length; i++) acc = (acc * 131 + text.charCodeAt(i)) >>> 0;
  return acc % 4;
}

export async function onRequest(context) {
  const { request, env } = context;
  const parsed = new URL(request.url);
  if (parsed.pathname.startsWith("/api/")) return context.next();

  const response = await context.next();
  const store = env && env.WIKI_KV;
  if (!store || (request.method !== "GET" && request.method !== "HEAD")) return response;

  const ua = request.headers.get("user-agent") || "";
  const matched = matchCrawler(ua);
  if (!matched) return response;

  const route = parsed.pathname.slice(0, 140) || "/";
  const code = response.status || 200;
  const day = dayStamp();
  const kvKey = `wk:bot:${day}:${bucketOf(matched.id + route)}`;
  const ip = (request.headers.get("cf-connecting-ip") || "").slice(0, 64);
  const region = String((request.cf && request.cf.country) || request.headers.get("cf-ipcountry") || "").toUpperCase().slice(0, 4);

  const job = (async () => {
    try {
      const rec = (await store.get(kvKey, "json")) || {
        day,
        agents: {},
        live: [],
        codes: { s2: 0, s4: 0, s5: 0 },
      };
      if (!rec.agents) rec.agents = {};
      if (!Array.isArray(rec.live)) rec.live = [];
      if (!rec.codes) rec.codes = { s2: 0, s4: 0, s5: 0 };

      const entry = rec.agents[matched.id] || { tier: matched.tier, ok: 0, fail: 0, urls: {} };
      if (code >= 200 && code < 400) {
        entry.ok += 1;
        rec.codes.s2 += 1;
      } else if (code >= 500) {
        entry.fail += 1;
        rec.codes.s5 += 1;
      } else {
        entry.fail += 1;
        rec.codes.s4 += 1;
      }
      if (!entry.urls) entry.urls = {};
      if (entry.urls[route] !== undefined || Object.keys(entry.urls).length < 180) {
        entry.urls[route] = (entry.urls[route] || 0) + 1;
      }
      rec.agents[matched.id] = entry;

      if (matched.tier === "fetch") {
        rec.live.unshift({ ts: Date.now(), agent: matched.id, route, ip, cc: region, code });
        if (rec.live.length > 40) rec.live = rec.live.slice(0, 40);
      }

      await store.put(kvKey, JSON.stringify(rec), { expirationTtl: 35 * 86400 });
    } catch (_) {}
  })();

  if (context.waitUntil) context.waitUntil(job);
  return response;
}
