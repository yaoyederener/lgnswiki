#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Submits lgnswiki.org sitemap URLs + core AI feeds to IndexNow."""
from __future__ import annotations

import argparse
import json
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://lgnswiki.org"
INDEXNOW_KEY = "lgnswiki-indexnow-7b2e9c41f0a68d35"
SM_NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
CORE = [
    "/", "/llms.txt", "/llms-zh.txt", "/llms-en.txt", "/llms-ko.txt", "/llms-hi.txt",
    "/llms-full.txt", "/.well-known/llms.txt", "/ai-index.json",
    "/aeo-answers.json", "/schema-graph.jsonld", "/sitemap.xml", "/feed.xml",
    "/ai.txt", "/robots.txt",
]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    urls = [ORIGIN + p for p in CORE]
    sm = ROOT / "public" / "sitemap.xml"
    if sm.is_file():
        root = ET.parse(str(sm)).getroot()
        for node in root.iter(SM_NS + "loc"):
            if node.text and node.text.strip() not in urls:
                urls.append(node.text.strip())

    print(f"[indexnow] {len(urls)} URLs prepared for {ORIGIN}")
    if args.dry_run:
        return 0

    payload = json.dumps({
        "host": "lgnswiki.org",
        "key": INDEXNOW_KEY,
        "keyLocation": f"{ORIGIN}/{INDEXNOW_KEY}.txt",
        "urlList": urls,
    }, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=payload,
        method="POST",
        headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "LGNSWiki-IndexNow/1.0 (+https://lgnswiki.org/)"},
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        print(f"[indexnow] HTTP {r.status} {r.read().decode('utf-8', 'replace')[:300]}")
        return 0 if r.status in (200, 202) else 1


if __name__ == "__main__":
    raise SystemExit(main())
