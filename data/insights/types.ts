import type { LucideIcon } from 'lucide-react';

export type InsightBlock =
  | { type: 'p'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'numbered'; items: string[] }
  | { type: 'cards'; items: { title: string; description: string; icon: LucideIcon }[]; columns?: 2 | 3 }
  | { type: 'callout'; title: string; text: string; tone?: 'info' | 'warning' | 'success' }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'checklist'; title: string; items: string[]; note?: string };

export interface InsightSection {
  id: string;
  eyebrow: string;
  title: string;
  blocks: InsightBlock[];
}

export type InsightHeroKey =
  | 'justice-reach'
  | 'legal-information'
  | 'referral-network'
  | 'mobile-access'
  | 'digital-records'
  | 'connectivity'
  | 'responsible-ai'
  | 'digital-protection'
  | 'collaboration'
  | 'inclusive-system';

export interface InsightArticle {
  slug: string;
  part: number;
  title: string;
  subtitle: string;
  cardTitle: string;
  cardSummary: string;
  focus: string;
  publishedAt: string;
  readingTime: string;
  hero: InsightHeroKey;
  sections: InsightSection[];
  takeaways: string[];
  related: number[];
  seoTitle: string;
  seoDescription: string;
}

export const SERIES_TITLE = 'Digital Transformation & Access to Justice in Rural Papua New Guinea';
export const SERIES_SHORT = 'Digital Transformation & Access to Justice';
export const SERIES_DESCRIPTION =
  'A ten-part series exploring how digital transformation, innovation, partnerships and emerging technologies can support the law and justice sector, particularly in rural and remote Papua New Guinea.';
export const SERIES_URL = '/insights';

export const p = (text: string): InsightBlock => ({ type: 'p', text });
export const subheading = (text: string): InsightBlock => ({ type: 'subheading', text });
export const bullets = (items: string[]): InsightBlock => ({ type: 'bullets', items });
export const numbered = (items: string[]): InsightBlock => ({ type: 'numbered', items });
export const cards = (
  items: { title: string; description: string; icon: LucideIcon }[],
  columns: 2 | 3 = 2,
): InsightBlock => ({ type: 'cards', items, columns });
export const callout = (
  title: string,
  text: string,
  tone: 'info' | 'warning' | 'success' = 'info',
): InsightBlock => ({ type: 'callout', title, text, tone });
export const quote = (text: string, attribution?: string): InsightBlock => ({
  type: 'quote',
  text,
  attribution,
});
export const checklist = (title: string, items: string[], note?: string): InsightBlock => ({
  type: 'checklist',
  title,
  items,
  note,
});
export const section = (
  id: string,
  eyebrow: string,
  title: string,
  blocks: InsightBlock[],
): InsightSection => ({ id, eyebrow, title, blocks });
