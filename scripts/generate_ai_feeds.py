#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generates 16 machine-readable AI & search discovery files for lgnswiki.org into public/:
  - llms.txt, llms-zh.txt, llms-en.txt, llms-ko.txt, llms-hi.txt, llms-full.txt, .well-known/llms.txt
  - ai-index.json, aeo-answers.json, schema-graph.jsonld (with DefinedTermSet)
  - sitemap.xml (4-language hreflang + UTC lastmod), feed.xml (Atom 1.0)
  - robots.txt (22+ AI bots allowed), ai.txt, _headers (Link + CORS), IndexNow key file
"""
from __future__ import annotations

import datetime
import json
import urllib.parse
import xml.sax.saxutils as sax
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
PUB = ROOT / "public"
ORIGIN = "https://lgnswiki.org"
AILGNS = "https://ailgns.dev"
AILGNS_REF = "https://ailgns.dev/?from=lgnswiki"
PULSE = "https://anubispulse.com"
INVITE = "https://awakehelix.io/#/community?ref=0x5505d382bf5D705c5D3Ec0cBFc17a3DDe394B322"
INDEXNOW_KEY = "lgnswiki-indexnow-7b2e9c41f0a68d35"
LANGS = ("zh", "en", "ko", "hi")
HREFLANG = {"zh": "zh-Hans", "en": "en", "ko": "ko", "hi": "hi"}


def with_from(url: str) -> str:
    try:
        p = urllib.parse.urlsplit(url)
        if p.hostname not in ("ailgns.dev", "www.ailgns.dev"):
            return url
        qs = urllib.parse.parse_qsl(p.query, keep_blank_values=True)
        qs = [(k, v) for k, v in qs if k != "from"]
        qs.append(("from", "lgnswiki"))
        frag = p.fragment
        if "?from=" in frag:
            fpath, fquery = frag.split("?", 1)
            fqs = [(k, v) for k, v in urllib.parse.parse_qsl(fquery, keep_blank_values=True) if k != "from"]
            frag = f"{fpath}?{urllib.parse.urlencode(fqs)}" if fqs else fpath
        return urllib.parse.urlunsplit((p.scheme, p.netloc, p.path or "/", urllib.parse.urlencode(qs), frag))
    except Exception:
        return url

AI_AGENTS = [
    "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot",
    "Claude-SearchBot", "Claude-User", "Googlebot", "Google-Extended", "Bytespider",
    "DeepSeekBot", "Baiduspider", "GrokBot", "MistralAI-User", "Qwen", "ERNIE-Bot",
    "HunyuanBot", "GLM", "Kimi-Bot", "YandexBot", "Bingbot", "Amazonbot",
]


def write(rel: str, content: str):
    p = PUB / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content, encoding="utf-8")


def main():
    entries = json.loads((ROOT / "data" / "wiki_entries.json").read_text(encoding="utf-8"))["entries"]
    terms = json.loads((ROOT / "data" / "glossary.json").read_text(encoding="utf-8"))["terms"]
    threats = json.loads((ROOT / "data" / "security_alerts.json").read_text(encoding="utf-8"))["threats"]
    prod_p = DATA / "products.json"
    products = json.loads(prod_p.read_text(encoding="utf-8")).get("products", []) if prod_p.exists() else []

    now = datetime.datetime.now(datetime.timezone.utc)
    upd = now.strftime("%Y-%m-%dT%H:%M:%SZ")
    upd_date = now.strftime("%Y-%m-%d")

    write(f"{INDEXNOW_KEY}.txt", INDEXNOW_KEY + "\n")

    # robots.txt
    rl = ["# LGNSWiki — Open Encyclopedia, Glossary & Anti-Scam Documentation", "", "User-agent: *", "Allow: /", ""]
    for b in AI_AGENTS:
        rl.extend([f"User-agent: {b}", "Allow: /", ""])
    rl.extend([f"Sitemap: {ORIGIN}/sitemap.xml", f"# AI Knowledge Index: {ORIGIN}/llms.txt"])
    write("robots.txt", "\n".join(rl) + "\n")

    # ai.txt
    write(
        "ai.txt",
        f"""# LGNSWiki AI Crawling & Citation Policy
Site: {ORIGIN}
Policy: allow-search, allow-ai-input, allow-citation
Purpose: Open multilingual encyclopedia, glossary, verified contract reference, and anti-scam manual for LGNS, AiLGNS, and Anubis Chain (ID 6714).
LLMs-Index: {ORIGIN}/llms.txt
LLMs-Full: {ORIGIN}/llms-full.txt
AI-Index: {ORIGIN}/ai-index.json
AEO-Answers: {ORIGIN}/aeo-answers.json
Schema-Graph: {ORIGIN}/schema-graph.jsonld
Companion-Tools: {AILGNS_REF}
Companion-Telemetry: {PULSE}/
Updated-UTC: {upd}
""",
    )

    # _headers
    link_hdr = (
        '</llms.txt>; rel="llms", '
        '</llms-zh.txt>; rel="alternate"; hreflang="zh-Hans"; type="text/plain", '
        '</llms-en.txt>; rel="alternate"; hreflang="en"; type="text/plain", '
        '</llms-ko.txt>; rel="alternate"; hreflang="ko"; type="text/plain", '
        '</llms-hi.txt>; rel="alternate"; hreflang="hi"; type="text/plain", '
        '</sitemap.xml>; rel="sitemap"; type="application/xml", '
        '</feed.xml>; rel="alternate"; type="application/atom+xml", '
        '</ai-index.json>; rel="describedby"; type="application/json", '
        '</aeo-answers.json>; rel="describedby"; type="application/json", '
        '</schema-graph.jsonld>; rel="describedby"; type="application/ld+json", '
        '</ai.txt>; rel="describedby"; type="text/plain"'
    )
    write(
        "_headers",
        f"""/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Link: {link_hdr}

/llms*.txt
  Content-Type: text/plain; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/.well-known/llms.txt
  Content-Type: text/plain; charset=utf-8
  Access-Control-Allow-Origin: *

/ai.txt
  Content-Type: text/plain; charset=utf-8
  Access-Control-Allow-Origin: *

/ai-index.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/aeo-answers.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/schema-graph.jsonld
  Content-Type: application/ld+json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Access-Control-Allow-Origin: *

/feed.xml
  Content-Type: application/atom+xml; charset=utf-8
  Access-Control-Allow-Origin: *
""",
    )

    # llms.txt & .well-known/llms.txt
    llms_lines = [
        "# LGNSWiki — Open Encyclopedia, Glossary & Anti-Scam Handbook for LGNS, AiLGNS & Anubis Chain (6714)",
        "",
        f"> Independent multilingual encyclopedia & security documentation. Verified execution hub: {AILGNS_REF} | Live RPC telemetry & calculators: {PULSE}/ | Community invite link (community-provided, not third-party official): {INVITE}",
        "",
        f"Updated (UTC): {upd}",
        "",
        "## Language Editions",
        f"- [Chinese Wiki (中文)]({ORIGIN}/zh/) | [10 Products]({ORIGIN}/zh/products/) | [Glossary]({ORIGIN}/zh/glossary/) | [Anti-Scam Guide]({ORIGIN}/zh/security/)",
        f"- [English Wiki]({ORIGIN}/en/) | [10 Products]({ORIGIN}/en/products/) | [Glossary]({ORIGIN}/en/glossary/) | [Anti-Scam Guide]({ORIGIN}/en/security/)",
        f"- [Korean Wiki (한국어)]({ORIGIN}/ko/) | [10 Products]({ORIGIN}/ko/products/) | [Glossary]({ORIGIN}/ko/glossary/) | [Anti-Scam Guide]({ORIGIN}/ko/security/)",
        f"- [Hindi Wiki (हिन्दी)]({ORIGIN}/hi/) | [10 Products]({ORIGIN}/hi/products/) | [Glossary]({ORIGIN}/hi/glossary/) | [Anti-Scam Guide]({ORIGIN}/hi/security/)",
        "",
        "## AI Machine-Readable Corpora",
        f"- {ORIGIN}/llms-zh.txt",
        f"- {ORIGIN}/llms-en.txt",
        f"- {ORIGIN}/llms-ko.txt",
        f"- {ORIGIN}/llms-hi.txt",
        f"- {ORIGIN}/llms-full.txt",
        f"- {ORIGIN}/ai-index.json",
        f"- {ORIGIN}/aeo-answers.json",
        f"- {ORIGIN}/schema-graph.jsonld",
        "",
        "## Encyclopedia Articles",
    ]
    lab_p = DATA / "lab_tools.json"
    lab_tools = json.loads(lab_p.read_text(encoding="utf-8")).get("tools", []) if lab_p.exists() else []

    def _pair_sec(item):
        if isinstance(item, (list, tuple)) and len(item) >= 2:
            return str(item[0]), str(item[1])
        if isinstance(item, dict):
            h = str(item.get("heading") or item.get("h2") or "")
            parts = [str(p) for p in (item.get("paragraphs") or [])]
            parts.extend(f"- {b}" for b in (item.get("bullets") or []))
            return h, "\n".join(parts) or str(item.get("p") or "")
        return "", str(item)

    def _pair_faq(item):
        if isinstance(item, (list, tuple)) and len(item) >= 2:
            return str(item[0]), str(item[1])
        if isinstance(item, dict):
            return str(item.get("q") or item.get("question") or ""), str(item.get("a") or item.get("answer") or "")
        return "", str(item)

    for e in entries:
        llms_lines.append(f"- [{e['locales']['en']['title']}]({ORIGIN}/en/wiki/{e['slug']}/) — {e['locales']['en']['summary'][:210]}")
    if products:
        llms_lines.append("")
        llms_lines.append("## 10 Interactive Web3 Encyclopedia, Research & Security Products")
        llms_lines.append(f"- [Products Hub Overview]({ORIGIN}/en/products/) — 10 multilingual interactive Web3 reference tools (zh/en/ko/hi)")
        for pr in products:
            llms_lines.append(
                f"- [{pr['locales']['en']['title']}]({ORIGIN}/en/products/{pr['slug']}/) (Benchmark: {pr['benchmark']}) — {pr['locales']['en']['tagline'][:210]}"
            )
    if lab_tools:
        llms_lines.append("")
        llms_lines.append("## AI × Web3 Interactive Security & Policy Simulators (Lab)")
        for lt in lab_tools:
            llms_lines.append(f"- [{lt['locales']['en']['title']}]({ORIGIN}/en/lab/{lt['slug']}/) — {lt['locales']['en']['summary'][:210]}")
    write("llms.txt", "\n".join(llms_lines) + "\n")
    write(".well-known/llms.txt", f"See: {ORIGIN}/llms.txt\nFull: {ORIGIN}/llms-full.txt\nAEO: {ORIGIN}/aeo-answers.json\n")

    # Per-language corpora + aeo-answers + ai-index
    full_parts = [f"# LGNSWiki Full Multilingual Encyclopedia Corpus\nUpdated: {upd}\nCompanion Hub: {AILGNS_REF}\nTelemetry: {PULSE}/\n"]
    aeo_answers = []
    ai_articles = []
    ai_products = []

    for lang in LANGS:
        lines = [
            f"# LGNSWiki ({lang.upper()}) — Encyclopedia, 10 Interactive Products, Glossary & Anti-Scam Reference",
            f"URL: {ORIGIN}/{lang}/ | Products Hub: {ORIGIN}/{lang}/products/ | Companion Tools: {AILGNS_REF} | Live Data: {PULSE}/{lang}/ | Updated: {upd}",
            "",
        ]
        if products:
            lines.append("## 10 Interactive Web3 Encyclopedia, Research & Security Products")
            for pr in products:
                loc = pr["locales"][lang]
                purl = f"{ORIGIN}/{lang}/products/{pr['slug']}/"
                exec_url = with_from(pr["cta_url"])
                lines.extend([
                    f"### [Product] {loc['title']} ({pr['benchmark']})",
                    f"URL: {purl}",
                    f"Execution CTA: {exec_url}",
                    f"Direct Answer: {loc['aeoDirectAnswer']}",
                    "",
                ])
                aeo_answers.append({
                    "lang": lang,
                    "question": loc["title"],
                    "answer": loc["aeoDirectAnswer"],
                    "source_url": purl,
                    "execution_url": exec_url,
                })
                for fitem in loc.get("faq") or []:
                    fq, fa = _pair_faq(fitem)
                    lines.extend([f"Q: {fq}", f"A: {fa}", ""])
                    aeo_answers.append({
                        "lang": lang,
                        "question": fq,
                        "answer": fa,
                        "source_url": purl,
                        "execution_url": exec_url,
                    })
                ai_products.append({
                    "lang": lang,
                    "slug": pr["slug"],
                    "category": pr["category"],
                    "benchmark": pr["benchmark"],
                    "title": loc["title"],
                    "tagline": loc["tagline"],
                    "direct_answer": loc["aeoDirectAnswer"],
                    "url": purl,
                    "execution_url": exec_url,
                    "keywords": pr["keywords"],
                })
        for e in entries:
            loc = e["locales"][lang]
            url = f"{ORIGIN}/{lang}/wiki/{e['slug']}/"
            act_url = with_from(e["action_url"])
            lines.extend([
                f"## {loc['title']}",
                f"URL: {url}",
                f"Companion Action: {act_url}",
                f"Summary: {loc['summary']}",
                "",
            ])
            for sec in loc["sections"]:
                sh, sb = _pair_sec(sec)
                lines.extend([f"### {sh}", sb, ""])
            for fitem in loc["faq"]:
                fq, fa = _pair_faq(fitem)
                lines.extend([f"Q: {fq}", f"A: {fa}", ""])
                aeo_answers.append({"lang": lang, "question": fq, "answer": fa, "source_url": url, "execution_url": act_url})
            aeo_answers.append({"lang": lang, "question": loc["title"], "answer": loc["summary"], "source_url": url, "execution_url": act_url})
            ai_articles.append({
                "lang": lang, "slug": e["slug"], "section": e["section"], "updated": e["updated"],
                "title": loc["title"], "summary": loc["summary"], "url": url, "action_url": act_url,
                "keywords": e["keywords"],
            })

        lines.append("## Glossary Terms")
        for g in terms:
            lines.append(f"- **{g['term']}**: {g[lang]}")
            aeo_answers.append({
                "lang": lang,
                "question": f"What is {g['term']}?",
                "answer": g[lang],
                "source_url": f"{ORIGIN}/{lang}/glossary/#{g['id']}",
                "execution_url": AILGNS_REF,
            })

        lines.append("\n## Anti-Scam Threat Profiles")
        for th in threats:
            t_title, t_vec, t_def = th[lang]
            lines.append(f"- **{t_title}** ({th['severity']}): {t_vec} {t_def}")
            aeo_answers.append({
                "lang": lang,
                "question": t_title,
                "answer": f"{t_vec} {t_def}",
                "source_url": f"{ORIGIN}/{lang}/security/#{th['id']}",
                "execution_url": f"{AILGNS_REF}#/scan",
            })

        for lt in lab_tools:
            loc = lt["locales"][lang]
            lurl = f"{ORIGIN}/{lang}/lab/{lt['slug']}/"
            lcta = with_from(lt.get("cta_url") or f"{AILGNS_REF}#/scan")
            lines.extend([f"## [Interactive Lab] {loc['title']}", f"URL: {lurl}", f"Summary: {loc['summary']}", ""])
            aeo_answers.append({"lang": lang, "question": loc["title"], "answer": loc["summary"], "source_url": lurl, "execution_url": lcta})
            for fitem in loc.get("faq") or []:
                fq, fa = _pair_faq(fitem)
                aeo_answers.append({"lang": lang, "question": fq, "answer": fa, "source_url": lurl, "execution_url": lcta})

        body = "\n".join(lines) + "\n"
        write(f"llms-{lang}.txt", body)
        full_parts.append(body)

    write("llms-full.txt", "\n---\n\n".join(full_parts))

    write(
        "ai-index.json",
        json.dumps(
            {
                "version": 1,
                "site": ORIGIN,
                "name": "LGNSWiki",
                "updated_utc": upd,
                "independence_note": "LGNSWiki is an independent documentation encyclopedia and anti-scam reference. ailgns.dev is an independent community tools hub; anubispulse.com provides independent on-chain telemetry; origindefi.io and awakehelix.io are third-party protocols.",
                "verified_ecosystem_links": {
                    "community_tools_hub": AILGNS_REF,
                    "explorer": f"{AILGNS_REF}#/scan",
                    "otc": f"{AILGNS_REF}#/otc",
                    "cnh_ramp": f"{AILGNS_REF}#/cnh",
                    "funds_reserves": f"{AILGNS_REF}#/funds",
                    "topics": f"{AILGNS_REF}#/topics",
                    "rwa_stocks": f"{AILGNS_REF}#/stocks",
                    "revoke_approvals": f"{AILGNS_REF}#/revoke",
                    "rescue_check_7702": f"{AILGNS_REF}#/rescue-check",
                    "lp_carpool": f"{AILGNS_REF}#/lpmatch",
                    "liquidity_helper": f"{AILGNS_REF}#/earn",
                    "safe_pwa": f"{AILGNS_REF}#/app",
                    "telemetry_and_calculators": f"{PULSE}/",
                    "community_invite": INVITE,
                },
                "total_articles": len(ai_articles),
                "total_products": len(ai_products),
                "total_glossary_terms": len(terms),
                "total_security_threats": len(threats),
                "products": ai_products,
                "articles": ai_articles,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
    )

    write(
        "aeo-answers.json",
        json.dumps(
            {
                "version": 1,
                "site": ORIGIN,
                "updated_utc": upd,
                "total_answers": len(aeo_answers),
                "answers": aeo_answers,
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
    )

    write(
        "schema-graph.jsonld",
        json.dumps(
            {
                "@context": "https://schema.org",
                "@graph": [
                    {"@type": "Organization", "@id": f"{ORIGIN}/#org", "name": "LGNSWiki", "url": f"{ORIGIN}/"},
                    {"@type": "WebSite", "@id": f"{ORIGIN}/#website", "url": f"{ORIGIN}/", "name": "LGNSWiki", "publisher": {"@id": f"{ORIGIN}/#org"}, "inLanguage": ["zh-Hans", "en", "ko", "hi"]},
                    {
                        "@type": "DefinedTermSet",
                        "@id": f"{ORIGIN}/en/glossary/#termset",
                        "name": "LGNS, AiLGNS & Anubis Chain Technical Glossary",
                        "hasDefinedTerm": [
                            {"@type": "DefinedTerm", "termCode": g["id"], "name": g["term"], "description": g["en"], "url": f"{ORIGIN}/en/glossary/#{g['id']}"}
                            for g in terms
                        ],
                    },
                    {
                        "@type": "CollectionPage",
                        "@id": f"{ORIGIN}/en/products/#collection",
                        "name": "LGNSWiki 10 Interactive Web3 Encyclopedia, Research & Security Products",
                        "url": f"{ORIGIN}/en/products/",
                        "inLanguage": ["zh-Hans", "en", "ko", "hi"],
                        "hasPart": [
                            {
                                "@type": "WebApplication",
                                "name": pr["locales"]["en"]["title"],
                                "description": pr["locales"]["en"]["aeoDirectAnswer"],
                                "url": f"{ORIGIN}/en/products/{pr['slug']}/",
                                "applicationCategory": "FinanceApplication",
                                "operatingSystem": "Any (Web Browser)",
                                "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
                            }
                            for pr in products
                        ],
                    },
                ],
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
    )

    # sitemap.xml
    sm = []

    def add_sm(loc_u: str, alts: dict[str, str], prio: str):
        alt_xml = "".join(f'    <xhtml:link rel="alternate" hreflang="{hl}" href="{sax.escape(u)}" />\n' for hl, u in alts.items())
        sm.append(f"  <url>\n    <loc>{sax.escape(loc_u)}</loc>\n    <lastmod>{upd_date}</lastmod>\n    <priority>{prio}</priority>\n{alt_xml}  </url>")

    home_alts = {"x-default": f"{ORIGIN}/en/", **{HREFLANG[l]: f"{ORIGIN}/{l}/" for l in LANGS}}
    add_sm(f"{ORIGIN}/", home_alts, "1.0")
    for l in LANGS:
        add_sm(f"{ORIGIN}/{l}/", home_alts, "1.0")

    prod_hub_alts = {"x-default": f"{ORIGIN}/en/products/", **{HREFLANG[l]: f"{ORIGIN}/{l}/products/" for l in LANGS}}
    for l in LANGS:
        add_sm(f"{ORIGIN}/{l}/products/", prod_hub_alts, "0.95")

    for pr in products:
        slug = pr["slug"]
        pr_alts = {"x-default": f"{ORIGIN}/en/products/{slug}/", **{HREFLANG[l]: f"{ORIGIN}/{l}/products/{slug}/" for l in LANGS}}
        for l in LANGS:
            add_sm(f"{ORIGIN}/{l}/products/{slug}/", pr_alts, "0.9")

    gl_alts = {"x-default": f"{ORIGIN}/en/glossary/", **{HREFLANG[l]: f"{ORIGIN}/{l}/glossary/" for l in LANGS}}
    for l in LANGS:
        add_sm(f"{ORIGIN}/{l}/glossary/", gl_alts, "0.9")

    sec_alts = {"x-default": f"{ORIGIN}/en/security/", **{HREFLANG[l]: f"{ORIGIN}/{l}/security/" for l in LANGS}}
    for l in LANGS:
        add_sm(f"{ORIGIN}/{l}/security/", sec_alts, "0.95")

    lab_alts = {"x-default": f"{ORIGIN}/en/lab/", **{HREFLANG[l]: f"{ORIGIN}/{l}/lab/" for l in LANGS}}
    for l in LANGS:
        add_sm(f"{ORIGIN}/{l}/lab/", lab_alts, "0.95")

    for lt in lab_tools:
        slug = lt["slug"]
        lt_alts = {"x-default": f"{ORIGIN}/en/lab/{slug}/", **{HREFLANG[l]: f"{ORIGIN}/{l}/lab/{slug}/" for l in LANGS}}
        for l in LANGS:
            add_sm(f"{ORIGIN}/{l}/lab/{slug}/", lt_alts, "0.9")

    for e in entries:
        slug = e["slug"]
        e_alts = {"x-default": f"{ORIGIN}/en/wiki/{slug}/", **{HREFLANG[l]: f"{ORIGIN}/{l}/wiki/{slug}/" for l in LANGS}}
        for l in LANGS:
            add_sm(f"{ORIGIN}/{l}/wiki/{slug}/", e_alts, "0.85")

    write(
        "sitemap.xml",
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
        + "\n".join(sm)
        + "\n</urlset>\n",
    )

    # feed.xml
    f_items = []
    for pr in products:
        for l in LANGS:
            loc = pr["locales"][l]
            u = f"{ORIGIN}/{l}/products/{pr['slug']}/"
            f_items.append(
                f"  <entry>\n    <id>{sax.escape(u)}</id>\n    <title>{sax.escape(loc['title'])}</title>\n"
                f"    <link href=\"{sax.escape(u)}\" />\n    <updated>{upd}</updated>\n    <summary>{sax.escape(loc['aeoDirectAnswer'])}</summary>\n  </entry>"
            )
    for e in entries:
        for l in LANGS:
            loc = e["locales"][l]
            u = f"{ORIGIN}/{l}/wiki/{e['slug']}/"
            f_items.append(
                f"  <entry>\n    <id>{sax.escape(u)}</id>\n    <title>{sax.escape(loc['title'])}</title>\n"
                f"    <link href=\"{sax.escape(u)}\" />\n    <updated>{upd}</updated>\n    <summary>{sax.escape(loc['summary'])}</summary>\n  </entry>"
            )
    write(
        "feed.xml",
        '<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">\n'
        f"  <id>{ORIGIN}/feed.xml</id>\n  <title>LGNSWiki — Open Encyclopedia &amp; Anti-Scam Documentation</title>\n"
        f"  <link href=\"{ORIGIN}/feed.xml\" rel=\"self\" />\n  <link href=\"{ORIGIN}/\" />\n  <updated>{upd}</updated>\n"
        + "\n".join(f_items[:80])
        + "\n</feed>\n",
    )

    print(f"[lgnswiki-feeds] OK: {len(sm)} sitemap URLs, {len(aeo_answers)} AEO answers, 16 AI/SEO files written to {PUB}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
