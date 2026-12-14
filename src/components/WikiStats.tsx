"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function sessionToken(): string {
  try {
    const key = "lw_tok_1";
    let val = sessionStorage.getItem(key);
    if (!val || val.length < 8) {
      val = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      sessionStorage.setItem(key, val);
    }
    return val;
  } catch {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }
}

function appendWikiRef(rawHref: string): string {
  try {
    const parsed = new URL(rawHref);
    if (!/^(www\.)?ailgns\.dev$/i.test(parsed.hostname)) return rawHref;
    if (!parsed.searchParams.has("from")) {
      parsed.searchParams.set("from", "lgnswiki");
    }
    return parsed.toString();
  } catch {
    return rawHref;
  }
}

function postMetric(data: Record<string, unknown>) {
  try {
    const json = JSON.stringify(data);
    if (navigator.sendBeacon) {
      if (navigator.sendBeacon("/api/wiki-m", new Blob([json], { type: "application/json" }))) return;
    }
    fetch("/api/wiki-m", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: json,
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

export default function WikiStats() {
  const loc = usePathname() || "/";

  useEffect(() => {
    if (typeof window === "undefined") return;
    const h = window.location.hostname;
    if (h !== "lgnswiki.org" && h !== "www.lgnswiki.org") return;

    const wid = sessionToken();
    const entered = Date.now();
    let views = 1;
    try {
      views = Math.min(99, (Number(sessionStorage.getItem("lw_vw_1")) || 0) + 1);
      sessionStorage.setItem("lw_vw_1", String(views));
    } catch {}

    const qs = new URLSearchParams(window.location.search);
    const tag = qs.get("utm_source") || qs.get("from") || "";
    const term = qs.get("q") || qs.get("utm_term") || "";
    const lg = (loc.split("/").filter(Boolean)[0] || "en").slice(0, 8);
    const dev = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "mobile" : "desktop";

    postMetric({
      wid,
      act: "view",
      loc,
      from: document.referrer || "",
      tag,
      term,
      lg,
      dev,
      views,
      sec: 0,
    });

    const reportStay = () => {
      const sec = Math.max(0, Math.round((Date.now() - entered) / 1000));
      if (sec < 2) return;
      postMetric({ wid, act: "stay", loc, views, sec, lg, dev });
    };

    const tid = window.setTimeout(reportStay, 24000);
    const handleVis = () => {
      if (document.visibilityState === "hidden") reportStay();
    };
    const handleOut = (ev: MouseEvent) => {
      const link = (ev.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const raw = link.getAttribute("href") || "";
      if (!/ailgns\.dev/i.test(raw)) return;
      const nextHref = appendWikiRef(link.href);
      if (nextHref !== link.href) link.href = nextHref;
      const sec = Math.max(0, Math.round((Date.now() - entered) / 1000));
      postMetric({ wid, act: "exit", loc, views, sec, lg, dev, dst: nextHref });
    };

    document.addEventListener("visibilitychange", handleVis);
    window.addEventListener("pagehide", reportStay);
    document.addEventListener("click", handleOut, true);

    return () => {
      window.clearTimeout(tid);
      document.removeEventListener("visibilitychange", handleVis);
      window.removeEventListener("pagehide", reportStay);
      document.removeEventListener("click", handleOut, true);
    };
  }, [loc]);

  return null;
}
