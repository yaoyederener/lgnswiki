#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Local (--local) & Live (--live) AI/GEO/SEO Audit for LGNSWiki."""
from __future__ import annotations

import argparse
import json
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "out"
ORIGIN = "https://lgnswiki.org"

REQUIRED = [
    "index.html", "robots.txt", "ai.txt", "_headers", "sitemap.xml", "feed.xml",
    "llms.txt", "llms-zh.txt", "llms-en.txt", "llms-ko.txt", "llms-hi.txt",
    "llms-full.txt", ".well-known/llms.txt", "ai-index.json", "aeo-answers.json",
    "schema-graph.jsonld", "lgnswiki-indexnow-7b2e9c41f0a68d35.txt",
]

AI_UAS = [
    "OAI-SearchBot/1.0", "ChatGPT-User/1.0", "PerplexityBot/1.0", "ClaudeBot/1.0",
    "Claude-SearchBot/1.0", "Googlebot/2.1", "Bingbot/2.0", "DeepSeekBot/1.0",
    "Bytespider/1.0", "Baiduspider/1.0", "GrokBot/1.0", "Qwen/1.0",
]


def audit_local() -> int:
    fails = []
    for rel in REQUIRED:
        p = OUT / rel
        if not p.is_file() or p.stat().st_size == 0:
            fails.append(f"missing {rel}")
    for jf in ("ai-index.json", "aeo-answers.json", "schema-graph.jsonld"):
        try:
            json.loads((OUT / jf).read_text(encoding="utf-8"))
        except Exception as e:
            fails.append(f"invalid json {jf}: {e}")
    # Immutable treasury address lock guard
    t_src = ROOT / "src" / "lib" / "treasury.ts"
    if t_src.exists() and "0xedb9c6900a11d2dd37da6b59f3604c35a39db1e6" not in t_src.read_text(encoding="utf-8"):
        fails.append("CRITICAL: TREASURY_ADDRESS missing or mutated in src/lib/treasury.ts")
    lt_json = ROOT / "data" / "lab_tools.json"
    if lt_json.exists():
        ld = json.loads(lt_json.read_text(encoding="utf-8"))
        if str(ld.get("treasury", "")).lower() != "0xedb9c6900a11d2dd37da6b59f3604c35a39db1e6":
            fails.append("CRITICAL: lab_tools.json treasury address mismatch")
    htmls = [p for p in OUT.rglob("index.html") if "404" not in str(p)]
    ld_ok = sum(1 for h in htmls if "application/ld+json" in h.read_text(encoding="utf-8"))
    for h in htmls:
        if "browser.anubispace.org" in h.read_text(encoding="utf-8"):
            fails.append(f"forbidden explorer link in {h}")
    if len(htmls) < 50:
        fails.append(f"too few html pages: {len(htmls)}")
    if fails:
        for f in fails:
            print("FAIL:", f, file=sys.stderr)
        return 1
    print(f"PASS local audit: {len(REQUIRED)} core AI/SEO files + {len(htmls)} static pages ({ld_ok} with JSON-LD)")
    return 0


def audit_live() -> int:
    fails = []
    for ep in ["/", "/zh/", "/en/glossary/", "/zh/security/", "/llms.txt", "/llms-full.txt", "/ai-index.json", "/aeo-answers.json", "/sitemap.xml", "/robots.txt"]:
        try:
            req = urllib.request.Request(ORIGIN + ep, headers={"User-Agent": "OAI-SearchBot/1.0"})
            with urllib.request.urlopen(req, timeout=15) as r:
                body = r.read().decode("utf-8", "replace")
                if r.status != 200 or len(body) < 80:
                    fails.append(f"live {ep}: status={r.status}")
                if ep == "/" and "llms.txt" not in (r.headers.get("Link") or ""):
                    fails.append("live / missing Link header for llms.txt")
        except Exception as e:
            fails.append(f"live {ep}: {e}")
    for ua in AI_UAS:
        try:
            req = urllib.request.Request(ORIGIN + "/llms.txt", headers={"User-Agent": ua})
            with urllib.request.urlopen(req, timeout=12) as r:
                if r.status != 200:
                    fails.append(f"UA {ua}: HTTP {r.status}")
        except Exception as e:
            fails.append(f"UA {ua}: {e}")
    if fails:
        for f in fails:
            print("FAIL:", f, file=sys.stderr)
        return 1
    print(f"PASS live audit: {ORIGIN} 10 core endpoints + {len(AI_UAS)} AI crawler UAs all HTTP 200 with Link header!")
    return 0


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--local", action="store_true")
    p.add_argument("--live", action="store_true")
    args = p.parse_args()
    rc = 0
    if args.local or not args.live:
        rc |= audit_local()
    if args.live:
        rc |= audit_live()
    return rc


if __name__ == "__main__":
    raise SystemExit(main())
