"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Compass, Search } from "lucide-react";
import type { GlossaryTerm, WikiEntry } from "@/lib/data";
import type { WikiProduct } from "@/lib/products";
import { WIKI_UI, type Lang } from "@/lib/i18n";

export function WikiSearch({
  lang,
  entries,
  terms,
  products = [],
}: {
  lang: Lang;
  entries: WikiEntry[];
  terms: GlossaryTerm[];
  products?: WikiProduct[];
}) {
  const t = WIKI_UI[lang];
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase();

  const hitProducts = s
    ? products.filter(
        (p) =>
          p.locales[lang].title.toLowerCase().includes(s) ||
          p.locales[lang].shortTitle.toLowerCase().includes(s) ||
          p.locales[lang].tagline.toLowerCase().includes(s) ||
          p.benchmark.toLowerCase().includes(s) ||
          p.keywords.some((k) => k.toLowerCase().includes(s))
      )
    : [];

  const hitEntries = s
    ? entries.filter(
        (e) =>
          e.locales[lang].title.toLowerCase().includes(s) ||
          e.locales[lang].summary.toLowerCase().includes(s) ||
          e.keywords.some((k) => k.toLowerCase().includes(s))
      )
    : [];

  const hitTerms = s
    ? terms.filter((g) => g.term.toLowerCase().includes(s) || g[lang].toLowerCase().includes(s))
    : [];

  return (
    <div className="relative">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--wk-ink-subtle)]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
          className="min-h-[46px] w-full rounded-lg border border-[var(--wk-border-strong)] bg-white pl-10 pr-4 text-sm text-[var(--wk-ink)] placeholder:text-[var(--wk-ink-subtle)]"
        />
      </div>

      {s && (
        <div className="mt-2 rounded-lg border border-[var(--wk-border)] bg-white p-3">
          {hitProducts.length === 0 && hitEntries.length === 0 && hitTerms.length === 0 ? (
            <p className="text-xs text-[var(--wk-ink-muted)]">{t.searchEmpty}</p>
          ) : (
            <div className="space-y-3">
              {hitProducts.slice(0, 4).map((p) => (
                <Link
                  key={p.slug}
                  href={`/${lang}/products/${p.slug}/`}
                  className="flex items-start gap-2 rounded-md p-2 no-underline hover:bg-[var(--wk-cobalt-bg)]/50"
                >
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wk-cobalt)]" />
                  <div>
                    <div className="text-sm font-semibold text-[var(--wk-cobalt)]">
                      {p.locales[lang].title}
                    </div>
                    <div className="line-clamp-1 text-xs text-[var(--wk-ink-muted)]">
                      {p.benchmark} · {p.locales[lang].tagline}
                    </div>
                  </div>
                </Link>
              ))}
              {hitEntries.slice(0, 5).map((e) => (
                <Link
                  key={e.slug}
                  href={`/${lang}/wiki/${e.slug}/`}
                  className="flex items-start gap-2 rounded-md p-2 no-underline hover:bg-[var(--wk-sidebar)]"
                >
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--wk-cobalt)]" />
                  <div>
                    <div className="text-sm font-semibold text-[var(--wk-ink)]">
                      {e.locales[lang].title}
                    </div>
                    <div className="line-clamp-1 text-xs text-[var(--wk-ink-muted)]">
                      {e.locales[lang].summary}
                    </div>
                  </div>
                </Link>
              ))}
              {hitTerms.slice(0, 4).map((g) => (
                <Link
                  key={g.id}
                  href={`/${lang}/glossary/#${g.id}`}
                  className="block rounded-md p-2 no-underline hover:bg-[var(--wk-sidebar)]"
                >
                  <div className="text-xs font-bold text-[var(--wk-cobalt)]">{g.term}</div>
                  <div className="text-xs text-[var(--wk-ink-muted)]">{g[lang]}</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
