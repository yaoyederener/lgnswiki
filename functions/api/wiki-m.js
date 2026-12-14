// LGNSWiki Same-Origin Metrics Endpoint (/api/wiki-m)
// Accepts same-origin lgnswiki.org beacons; GET requires RSA-SHA256 signature.

const WIKI_PUB_SPKI =
  "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAlwdt7tMuaS19plp5mJN+v7ki7ZNONzI/9mTJhpJkREHX3oAgC+eidbvoyRaIg5os+4W0rw9QW6v2Hkxfn3uV+6TIq4c2ev+rsMuiz6dyh7R45WeBbjTVkXpTClt+O3DsmJTuK6KdP++pOAU9lJUbcGzdnKEpBGee0EoK8WfXAe5dEvMXqGW9hkalMVLi1faEI3wF8FTIgUdIO5pCLMSos5mY4pOXKaqUzdd0kYoKq5eLjhnV785dwsA636Wkwtw2YxPZJrjFj0u9CDGY/YmBLvgnYOMCHFWWr+LnIwg422Xe/G++q39+IXLAxzp0S7WdOSzLHpssnT9UY/h+gW2K7QIDAQAB";

const VALID_ORIGINS = new Set(["https://lgnswiki.org", "https://www.lgnswiki.org"]);

const CLOUD_ASN =
  /amazon|\baws\b|google cloud|google llc|microsoft|azure|digitalocean|linode|akamai|vultr|ovh|hetzner|alibaba|aliyun|tencent cloud|oracle|m247|datacamp|cdn77|leaseweb|contabo|cloudflare|hosting|server|data ?cent|\bvpn\b|proxy|colocation|zenlayer|\bdmit\b|cloud/i;

const ORIGIN_MAP = [
  [/chatgpt\.com|chat\.openai\.com|openai\.com/i, "ChatGPT", "ai"],
  [/perplexity\.ai/i, "Perplexity", "ai"],
  [/claude\.ai|anthropic\.com/i, "Claude", "ai"],
  [/gemini\.google\.com|bard\.google\.com/i, "Gemini", "ai"],
  [/deepseek\.com/i, "DeepSeek", "ai"],
  [/doubao\.com/i, "豆包", "ai"],
  [/kimi\.moonshot\.cn|kimi\.ai|moonshot\.cn/i, "Kimi", "ai"],
  [/yuanbao\.tencent\.com/i, "腾讯元宝", "ai"],
  [/tongyi\.aliyun\.com|qianwen\.com|qwen\.ai/i, "通义千问", "ai"],
  [/yiyan\.baidu\.com/i, "文心一言", "ai"],
  [/copilot\.microsoft\.com/i, "Copilot", "ai"],
  [/grok\.com|x\.ai/i, "Grok", "ai"],
  [/metaso\.cn/i, "秘塔 AI", "ai"],
  [/phind\.com|you\.com|poe\.com/i, "其他 AI", "ai"],
  [/google\./i, "Google", "seo"],
  [/bing\.com/i, "Bing", "seo"],
  [/baidu\.com/i, "百度", "seo"],
  [/toutiao\.com/i, "头条搜索", "seo"],
  [/quark\.cn|sm\.cn/i, "夸克", "seo"],
  [/sogou\.com/i, "搜狗", "seo"],
  [/so\.com/i, "360搜索", "seo"],
  [/naver\.com/i, "Naver", "seo"],
  [/yandex\./i, "Yandex", "seo"],
  [/duckduckgo\.com/i, "DuckDuckGo", "seo"],
  [/yahoo\./i, "Yahoo", "seo"],
  [/t\.co|twitter\.com|x\.com/i, "X / Twitter", "social"],
  [/youtube\.com|youtu\.be/i, "YouTube", "social"],
  [/t\.me|telegram\.org/i, "Telegram", "social"],
  [/zhihu\.com/i, "知乎", "social"],
  [/reddit\.com/i, "Reddit", "social"],
  [/debox\.pro|debox\.space/i, "DeBox", "social"],
  [/medium\.com/i, "Medium", "social"],
];

const APP_UA = [
  [/@deepseek-ai|deepseek/i, "DeepSeek", "ai"],
  [/ChatGPT\//i, "ChatGPT", "ai"],
  [/Doubao/i, "豆包", "ai"],
  [/Perplexity\//i, "Perplexity", "ai"],
  [/Kimi\//i, "Kimi", "ai"],
];

const SEARCH_KEYS = ["q", "wd", "word", "query", "text", "keyword", "p", "s", "utm_term"];
const textEnc = new TextEncoder();
const decodeB64 = (s) => Uint8Array.from(atob(s), (ch) => ch.charCodeAt(0));

function bjDateStr(ms = Date.now()) {
  return new Date(ms + 28800000).toISOString().slice(0, 10);
}

function windowDays(days) {
  const n = Math.max(1, Math.min(30, Number(days) || 7));
  const arr = [];
  const now = Date.now();
  for (let i = n - 1; i >= 0; i--) arr.push(bjDateStr(now - i * 86400000));
  return arr;
}

function shardOf(id) {
  let v = 7;
  for (let i = 0; i < id.length; i++) v = (v * 31 + id.charCodeAt(i)) >>> 0;
  return v % 4;
}

function resolveChannel(refStr, tagStr, termStr, uaStr) {
  let label = "直接访问";
  let kind = "direct";
  let kw = String(termStr || "").trim().slice(0, 100);

  for (const [re, nm, kd] of APP_UA) {
    if (re.test(uaStr)) {
      label = nm;
      kind = kd;
      break;
    }
  }

  if (refStr) {
    try {
      const parsed = new URL(refStr);
      const h = parsed.hostname.toLowerCase();
      if (!/^(www\.)?lgnswiki\.org$/.test(h)) {
        let found = false;
        for (const [re, nm, kd] of ORIGIN_MAP) {
          if (re.test(h)) {
            label = nm;
            kind = kd;
            found = true;
            break;
          }
        }
        if (!found) {
          label = h.replace(/^www\./, "").slice(0, 32);
          kind = "referral";
        }
        if (!kw) {
          for (const k of SEARCH_KEYS) {
            const val = (parsed.searchParams.get(k) || "").trim();
            if (val && val.length <= 100) {
              kw = val;
              break;
            }
          }
        }
      }
    } catch (_) {}
  }

  const cleanTag = String(tagStr || "").toLowerCase().trim();
  if (cleanTag && kind === "direct") {
    for (const [re, nm, kd] of ORIGIN_MAP) {
      if (re.test(cleanTag)) {
        label = nm;
        kind = kd;
        break;
      }
    }
    if (kind === "direct") {
      label = cleanTag.slice(0, 24);
      kind = "social";
    }
  }

  return { label, kind, kw };
}

function sendJson(status, obj) {
  return Response.json(obj, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function checkSignedRead(request, daysParam) {
  const ts = request.headers.get("x-wiki-ts") || "";
  const sig = request.headers.get("x-wiki-sig") || "";
  if (!/^\d{10}$/.test(ts) || !/^[A-Za-z0-9+/=]{300,600}$/.test(sig)) return false;
  const nowS = Math.floor(Date.now() / 1000);
  if (Math.abs(nowS - Number(ts)) > 300) return false;
  try {
    const algo = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
    const pubKey = await crypto.subtle.importKey("spki", decodeB64(WIKI_PUB_SPKI), algo, false, ["verify"]);
    return await crypto.subtle.verify(algo, pubKey, decodeB64(sig), textEnc.encode(`GET|/api/wiki-m|${daysParam}|${ts}`));
  } catch (_) {
    return false;
  }
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get("origin") || "";
  const hdrs = { "cache-control": "no-store" };
  if (VALID_ORIGINS.has(origin)) {
    hdrs["access-control-allow-origin"] = origin;
    hdrs["access-control-allow-methods"] = "POST, OPTIONS";
    hdrs["access-control-allow-headers"] = "content-type";
  }
  return new Response(null, { status: 204, headers: hdrs });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get("origin") || "";
  const hdrs = { "cache-control": "no-store" };
  if (!VALID_ORIGINS.has(origin)) return new Response(null, { status: 204, headers: hdrs });
  hdrs["access-control-allow-origin"] = origin;

  const store = env && env.WIKI_KV;
  if (!store) return new Response(null, { status: 204, headers: hdrs });

  let payload;
  try {
    const txt = await request.text();
    if (!txt || txt.length > 2048) return new Response(null, { status: 204, headers: hdrs });
    payload = JSON.parse(txt);
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return new Response(null, { status: 204, headers: hdrs });
  } catch (_) {
    return new Response(null, { status: 204, headers: hdrs });
  }

  const wid = String(payload.wid || "").replace(/[^a-z0-9_-]/gi, "").slice(0, 20);
  if (wid.length < 6) return new Response(null, { status: 204, headers: hdrs });

  const act = payload.act === "stay" || payload.act === "exit" ? payload.act : "view";
  const loc = String(payload.loc || "/").replace(/\?.*$/, "").slice(0, 140) || "/";
  const from = String(payload.from || "").slice(0, 280);
  const tag = String(payload.tag || "").slice(0, 32);
  const term = String(payload.term || "").slice(0, 100);
  const lg = String(payload.lg || "").slice(0, 12);
  const uaType = String(payload.dev || "").slice(0, 16);
  const sec = Math.max(0, Math.min(3600, Math.round(Number(payload.sec) || 0)));
  const views = Math.max(1, Math.min(99, Math.round(Number(payload.views) || 1)));
  const dst = String(payload.dst || "").slice(0, 180);

  const ip = (request.headers.get("cf-connecting-ip") || "").slice(0, 64);
  const cf = request.cf || {};
  const cc = String(cf.country || request.headers.get("cf-ipcountry") || "").toUpperCase().slice(0, 4);
  const isp = String(cf.asOrganization || "").slice(0, 44);
  const dc = CLOUD_ASN.test(isp) ? 1 : 0;
  const ua = request.headers.get("user-agent") || "";
  const now = Date.now();
  const day = bjDateStr(now);
  const key = `wk:vis:${day}:${shardOf(wid)}`;

  const saveTask = (async () => {
    try {
      const box = (await store.get(key, "json")) || {
        day,
        rows: [],
        agg: { n: 0, pv: 0, ai: 0, seo: 0, soc: 0, dir: 0, out: 0 },
      };
      if (!Array.isArray(box.rows)) box.rows = [];
      if (!box.agg) box.agg = { n: 0, pv: 0, ai: 0, seo: 0, soc: 0, dir: 0, out: 0 };

      const prev = box.rows.find((x) => x && x.wid === wid);
      if (prev) {
        if (sec > (prev.sec || 0)) prev.sec = sec;
        if (views > (prev.views || 1)) {
          box.agg.pv += views - (prev.views || 1);
          prev.views = views;
        }
        prev.last = loc;
        prev.u = now;
        if (act === "exit" && dst) {
          if (!Array.isArray(prev.exits)) prev.exits = [];
          if (!prev.exits.includes(dst) && prev.exits.length < 8) {
            prev.exits.push(dst);
            box.agg.out = (box.agg.out || 0) + 1;
          }
        }
      } else {
        if (act === "stay" && sec === 0 && !from) return;
        const ch = resolveChannel(from, tag, term, ua);
        const item = {
          wid,
          t: now,
          u: now,
          ip,
          cc,
          isp,
          dc,
          src: ch.label,
          cat: ch.kind,
          kw: ch.kw,
          entry: loc,
          last: loc,
          sec,
          views,
          lg,
          dev: uaType,
          exits: act === "exit" && dst ? [dst] : [],
        };
        box.rows.unshift(item);
        if (box.rows.length > 140) {
          const ext = box.rows.filter((x) => x && x.cat !== "direct");
          const dir = box.rows.filter((x) => x && x.cat === "direct");
          const keepE = Math.min(ext.length, 115);
          box.rows = ext
            .slice(0, keepE)
            .concat(dir.slice(0, Math.max(25, 140 - keepE)))
            .sort((a, b) => (b.t || 0) - (a.t || 0));
        }
        box.agg.n += 1;
        box.agg.pv += views;
        if (ch.kind === "ai") box.agg.ai += 1;
        else if (ch.kind === "seo") box.agg.seo += 1;
        else if (ch.kind === "direct") box.agg.dir += 1;
        else box.agg.soc += 1;
        if (item.exits.length) box.agg.out = (box.agg.out || 0) + 1;
      }

      await store.put(key, JSON.stringify(box), { expirationTtl: 35 * 86400 });
    } catch (_) {}
  })();

  if (context.waitUntil) context.waitUntil(saveTask);
  else await saveTask;
  return new Response(null, { status: 204, headers: hdrs });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const u = new URL(request.url);
  const daysStr = String(Math.max(1, Math.min(30, Number(u.searchParams.get("days")) || 7)));
  if (!(await checkSignedRead(request, daysStr))) {
    return sendJson(403, { error: "unauthorized" });
  }
  const store = env && env.WIKI_KV;
  if (!store) return sendJson(503, { error: "kv_missing" });

  const days = windowDays(Number(daysStr));
  const vKeys = [];
  const bKeys = [];
  for (const d of days) {
    for (let i = 0; i < 4; i++) {
      vKeys.push({ d, k: `wk:vis:${d}:${i}` });
      bKeys.push({ d, k: `wk:bot:${d}:${i}` });
    }
  }

  const [vData, bData] = await Promise.all([
    Promise.all(vKeys.map((x) => store.get(x.k, "json").catch(() => null))),
    Promise.all(bKeys.map((x) => store.get(x.k, "json").catch(() => null))),
  ]);

  const ipAll = new Set();
  const ipAi = new Set();
  const ipSeo = new Set();
  const ipExt = new Set();
  const aiEng = new Map();
  const seoEng = new Map();
  const geo = new Map();
  const pages = new Map();
  const kws = new Map();
  const exits = new Map();
  const byDay = new Map(days.map((d) => [d, { day: d, sessions: 0, ips: new Set(), ai: 0, seo: 0, out: 0, bots: 0, aiFetch: 0 }]));

  let sessions = 0, pvSum = 0, aiN = 0, seoN = 0, socN = 0, dirN = 0, outN = 0, secSum = 0, bounceN = 0;
  let uN = 0, uPv = 0, uAi = 0, uSeo = 0, uOut = 0;
  const extList = [];

  for (let idx = 0; idx < vData.length; idx++) {
    const box = vData[idx];
    if (!box) continue;
    if (box.agg) {
      uN += Number(box.agg.n) || 0;
      uPv += Number(box.agg.pv) || 0;
      uAi += Number(box.agg.ai) || 0;
      uSeo += Number(box.agg.seo) || 0;
      uOut += Number(box.agg.out) || 0;
    }
    if (!Array.isArray(box.rows)) continue;
    const dm = byDay.get(vKeys[idx].d);
    for (const r of box.rows) {
      if (!r || !r.wid) continue;
      sessions++;
      const pv = Math.max(1, Number(r.views) || 1);
      const sec = Number(r.sec) || 0;
      pvSum += pv;
      secSum += sec;
      if (sec < 10) bounceN++;
      if (r.ip) { ipAll.add(r.ip); if (dm) dm.ips.add(r.ip); }
      if (dm) dm.sessions++;

      if (r.cat === "ai") {
        aiN++;
        if (r.ip) { ipAi.add(r.ip); ipExt.add(r.ip); }
        if (dm) dm.ai++;
        const e = aiEng.get(r.src) || { src: r.src, n: 0, ips: new Set(), out: 0, dwSum: 0 };
        e.n++; if (r.ip) e.ips.add(r.ip); e.dwSum += sec; if (r.exits && r.exits.length) e.out++;
        aiEng.set(r.src, e);
      } else if (r.cat === "seo") {
        seoN++;
        if (r.ip) { ipSeo.add(r.ip); ipExt.add(r.ip); }
        if (dm) dm.seo++;
        const e = seoEng.get(r.src) || { src: r.src, n: 0, ips: new Set(), out: 0, dwSum: 0 };
        e.n++; if (r.ip) e.ips.add(r.ip); e.dwSum += sec; if (r.exits && r.exits.length) e.out++;
        seoEng.set(r.src, e);
      } else if (r.cat === "direct") {
        dirN++;
      } else {
        socN++;
        if (r.ip) ipExt.add(r.ip);
      }

      if (r.cat !== "direct") {
        extList.push({
          t: r.t, ip: r.ip, cc: r.cc, isp: r.isp, dc: r.dc, src: r.src, cat: r.cat,
          kw: r.kw, entry: r.entry, dw: sec, pv, outs: r.exits || [],
        });
      }

      const cc = r.cc || "未知";
      const g = geo.get(cc) || { cc, n: 0, ips: new Set(), ai: 0, seo: 0 };
      g.n++; if (r.ip) g.ips.add(r.ip); if (r.cat === "ai") g.ai++; if (r.cat === "seo") g.seo++;
      geo.set(cc, g);

      const pg = r.entry || "/";
      const p = pages.get(pg) || { path: pg, n: 0, ai: 0, seo: 0, out: 0, dwSum: 0 };
      p.n++; if (r.cat === "ai") p.ai++; if (r.cat === "seo") p.seo++; p.dwSum += sec;
      if (r.exits && r.exits.length) p.out++;
      pages.set(pg, p);

      if (r.kw) {
        const k = kws.get(r.kw) || { kw: r.kw, n: 0, ai: 0, seo: 0, out: 0 };
        k.n++; if (r.cat === "ai") k.ai++; if (r.cat === "seo") k.seo++;
        if (r.exits && r.exits.length) k.out++;
        kws.set(r.kw, k);
      }

      if (Array.isArray(r.exits) && r.exits.length) {
        outN += r.exits.length;
        if (dm) dm.out += r.exits.length;
        for (const ex of r.exits) exits.set(ex, (exits.get(ex) || 0) + 1);
      }
    }
  }

  const botAgg = new Map();
  const urlBot = new Map();
  const fetches = [];
  let botTot = 0, aiFetchTot = 0, aiCrawlTot = 0, seoCrawlTot = 0, e4 = 0, e5 = 0;

  for (let idx = 0; idx < bData.length; idx++) {
    const rec = bData[idx];
    if (!rec) continue;
    const dm = byDay.get(bKeys[idx].d);
    if (rec.codes) {
      e4 += Number(rec.codes.s4) || 0;
      e5 += Number(rec.codes.s5) || 0;
    }
    if (rec.agents) {
      for (const [id, info] of Object.entries(rec.agents)) {
        const ok = Number(info.ok) || 0;
        const fail = Number(info.fail) || 0;
        const tot = ok + fail;
        botTot += tot;
        const normCat = info.tier === "fetch" ? "ai_fetch" : info.tier === "seo_crawl" ? "seo" : info.tier === "ai_train" ? "ai_train" : "ai_search";
        if (normCat === "ai_fetch") aiFetchTot += tot;
        else if (normCat === "seo") seoCrawlTot += tot;
        else aiCrawlTot += tot;
        if (dm) {
          dm.bots += tot;
          if (normCat === "ai_fetch") dm.aiFetch += tot;
        }
        const ba = botAgg.get(id) || { bot: id, cat: normCat, ok: 0, err: 0, paths: new Set() };
        ba.ok += ok;
        ba.err += fail;
        if (info.urls) {
          for (const [uPath, cnt] of Object.entries(info.urls)) {
            ba.paths.add(uPath);
            const ub = urlBot.get(uPath) || { path: uPath, total: 0, aiFetch: 0, seo: 0, bots: new Set() };
            ub.total += Number(cnt) || 0;
            if (normCat === "ai_fetch") ub.aiFetch += Number(cnt) || 0;
            if (normCat === "seo") ub.seo += Number(cnt) || 0;
            ub.bots.add(id);
            urlBot.set(uPath, ub);
          }
        }
        botAgg.set(id, ba);
      }
    }
    if (Array.isArray(rec.live)) {
      for (const lv of rec.live) {
        fetches.push({ t: lv.ts, bot: lv.agent, path: lv.route, ip: lv.ip, cc: lv.cc, st: lv.code });
      }
    }
  }

  extList.sort((a, b) => (b.t || 0) - (a.t || 0));
  fetches.sort((a, b) => (b.t || 0) - (a.t || 0));

  return sendJson(200, {
    site: "lgnswiki.org",
    updated: new Date(Date.now() + 28800000).toISOString().replace("T", " ").slice(0, 19),
    range: { from: days[0], to: days[days.length - 1], days: days.length },
    summary: {
      sessions: Math.max(sessions, uN),
      pv: Math.max(pvSum, uPv),
      uniqueIps: ipAll.size,
      extUniqueIps: ipExt.size,
      aiSessions: Math.max(aiN, uAi),
      aiUniqueIps: ipAi.size,
      seoSessions: Math.max(seoN, uSeo),
      seoUniqueIps: ipSeo.size,
      socialSessions: socN,
      directSessions: dirN,
      outboundClicks: Math.max(outN, uOut),
      avgDwell: sessions ? Math.round(secSum / sessions) : 0,
      bounceRate: sessions ? Math.round((bounceN / sessions) * 100) : 0,
    },
    byAiEngine: [...aiEng.values()]
      .map((x) => ({ src: x.src, n: x.n, ips: x.ips.size, out: x.out, avgDwell: x.n ? Math.round(x.dwSum / x.n) : 0 }))
      .sort((a, b) => b.n - a.n),
    bySeoEngine: [...seoEng.values()]
      .map((x) => ({ src: x.src, n: x.n, ips: x.ips.size, out: x.out, avgDwell: x.n ? Math.round(x.dwSum / x.n) : 0 }))
      .sort((a, b) => b.n - a.n),
    byCountry: [...geo.values()]
      .map((x) => ({ cc: x.cc, n: x.n, ips: x.ips.size, ai: x.ai, seo: x.seo }))
      .sort((a, b) => b.n - a.n)
      .slice(0, 25),
    topPages: [...pages.values()]
      .map((x) => ({ path: x.path, n: x.n, ai: x.ai, seo: x.seo, out: x.out, avgDwell: x.n ? Math.round(x.dwSum / x.n) : 0 }))
      .sort((a, b) => b.n - a.n)
      .slice(0, 30),
    topKeywords: [...kws.values()].sort((a, b) => b.n - a.n).slice(0, 30),
    topOutbound: [...exits.entries()].map(([url, n]) => ({ url, n })).sort((a, b) => b.n - a.n).slice(0, 15),
    daily: [...byDay.values()].map((d) => ({
      day: d.day, sessions: d.sessions, uniqueIps: d.ips.size, ai: d.ai, seo: d.seo, out: d.out, bots: d.bots, aiFetch: d.aiFetch,
    })),
    bots: {
      total: botTot,
      aiFetch: aiFetchTot,
      aiCrawl: aiCrawlTot,
      seoCrawl: seoCrawlTot,
      err4xx: e4,
      err5xx: e5,
      uniqueCrawledPaths: urlBot.size,
      byBot: [...botAgg.values()]
        .map((b) => ({ bot: b.bot, cat: b.cat, ok: b.ok, err: b.err, paths: b.paths.size }))
        .sort((a, b) => (b.ok + b.err) - (a.ok + a.err)),
      topCrawledPaths: [...urlBot.values()]
        .map((p) => ({ path: p.path, total: p.total, aiFetch: p.aiFetch, seo: p.seo, bots: [...p.bots].slice(0, 6) }))
        .sort((a, b) => (b.aiFetch * 4 + b.total) - (a.aiFetch * 4 + a.total))
        .slice(0, 40),
      recentFetches: fetches.slice(0, 40),
    },
    recentExternal: extList.slice(0, 60),
  });
}
