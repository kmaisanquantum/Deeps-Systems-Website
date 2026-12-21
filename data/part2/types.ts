import type { LucideIcon } from 'lucide-react';

export type Part2Block =
  | { type: 'p'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'cards'; items: { title: string; description: string; icon: LucideIcon }[]; columns?: 2 | 3 }
  | { type: 'callout'; title: string; text: string; tone?: 'info' | 'warning' | 'success' }
  | { type: 'checklist'; title: string; items: string[]; note?: string }
  | { type: 'steps'; items: { title: string; description: string; icon: LucideIcon }[] }
  | { type: 'phases'; items: { phase: string; title: string; description: string; icon: LucideIcon }[] };

export interface Part2Section {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  blocks: Part2Block[];
}

export interface Part2Visual {
  label: string;
  title: string;
  stages: { label: string; detail: string; icon: LucideIcon }[];
  connections: { label: string; icon: LucideIcon }[];
  outputs: string[];
  note: string;
}

export interface Part2Article {
  slug: string;
  topic: string;
  cardLabel: string;
  cardTitle: string;
  cardSummary: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  visual: Part2Visual;
  sections: Part2Section[];
  related: { label: string; to: string }[];
}

export interface Part2SequenceItem {
  topic: string;
  cardLabel: string;
  title: string;
  summary: string;
  to: string;
}

export const p = (text: string): Part2Block => ({ type: 'p', text });
export const bullets = (items: string[]): Part2Block => ({ type: 'bullets', items });
export const cards = (
  items: { title: string; description: string; icon: LucideIcon }[],
  columns: 2 | 3 = 2,
): Part2Block => ({ type: 'cards', items, columns });
export const callout = (
  title: string,
  text: string,
  tone: 'info' | 'warning' | 'success' = 'info',
): Part2Block => ({ type: 'callout', title, text, tone });
export const checklist = (title: string, items: string[], note?: string): Part2Block => ({
  type: 'checklist',
  title,
  items,
  note,
});
export const steps = (items: { title: string; description: string; icon: LucideIcon }[]): Part2Block => ({
  type: 'steps',
  items,
});
export const phases = (items: { phase: string; title: string; description: string; icon: LucideIcon }[]): Part2Block => ({
  type: 'phases',
  items,
});
export const section = (
  id: string,
  number: string,
  eyebrow: string,
  title: string,
  blocks: Part2Block[],
): Part2Section => ({ id, number, eyebrow, title, blocks });
