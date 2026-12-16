import entriesRaw from "../../data/wiki_entries.json";
import glossaryRaw from "../../data/glossary.json";
import threatsRaw from "../../data/security_alerts.json";
import labToolsRaw from "../../data/lab_tools.json";
import type { Lang } from "./i18n";

export interface WikiEntryLocale {
  title: string;
  summary: string;
  sections: [string, string][];
  faq: [string, string][];
}

export interface WikiEntry {
  slug: string;
  section: "basics" | "chain" | "trading" | "security";
  updated: string;
  infobox: [string, string][];
  keywords: string[];
  action_url: string;
  locales: Record<Lang, WikiEntryLocale>;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  zh: string;
  en: string;
  ko: string;
  hi: string;
}

export interface SecurityThreat {
  id: string;
  severity: "critical" | "high" | "medium";
  zh: [string, string, string];
  en: [string, string, string];
  ko: [string, string, string];
  hi: [string, string, string];
}

export function getEntries(): WikiEntry[] {
  return (entriesRaw as unknown as { entries: WikiEntry[] }).entries;
}

export function getEntry(slug: string): WikiEntry | undefined {
  return getEntries().find((e) => e.slug === slug);
}

export function getGlossary(): GlossaryTerm[] {
  return (glossaryRaw as unknown as { terms: GlossaryTerm[] }).terms;
}

export interface WikiLabToolLocale {
  title: string;
  shortName: string;
  summary: string;
  ctaLabel: string;
  ctaNote: string;
  faq: [string, string][];
}

export interface WikiLabTool {
  slug: string;
  kind: "scam_quiz" | "tax_sim" | "custom_quiz";
  date: string;
  council_sponsors: string[];
  from_tag: string;
  cta_url: string;
  pro_dai?: number;
  custom_questions?: Array<{
    id: string;
    safeIdx: number;
    zh: { q: string; opts: string[]; explain: string };
    en: { q: string; opts: string[]; explain: string };
  }>;
  keywords: string[];
  locales: Record<Lang, WikiLabToolLocale>;
}

export function getThreats(): SecurityThreat[] {
  return (threatsRaw as unknown as { threats: SecurityThreat[] }).threats;
}

export function getLabTools(): WikiLabTool[] {
  return (labToolsRaw as unknown as { tools: WikiLabTool[] }).tools || [];
}

export function getLabToolBySlug(slug: string): WikiLabTool | undefined {
  return getLabTools().find((t) => t.slug === slug);
}
