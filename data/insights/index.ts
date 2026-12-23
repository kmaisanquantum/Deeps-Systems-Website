import type { InsightArticle } from './types';
import part1 from './part1';
import part2 from './part2';
import part3 from './part3';
import part4 from './part4';
import part5 from './part5';
import part6 from './part6';
import part7 from './part7';
import part8 from './part8';
import part9 from './part9';
import part10 from './part10';

export const insightsArticles: InsightArticle[] = [
  part1,
  part2,
  part3,
  part4,
  part5,
  part6,
  part7,
  part8,
  part9,
  part10,
].sort((a, b) => a.part - b.part);

export const insightsBySlug: Record<string, InsightArticle> = Object.fromEntries(
  insightsArticles.map((article) => [article.slug, article]),
);

export const insightHref = (article: Pick<InsightArticle, 'slug'>) => `/insights/${article.slug}`;

export const getInsightBySlug = (slug: string): InsightArticle | undefined => insightsBySlug[slug];

export const getInsightByPart = (part: number): InsightArticle | undefined =>
  insightsArticles.find((article) => article.part === part);

export const getAdjacentInsights = (part: number) => {
  const index = insightsArticles.findIndex((article) => article.part === part);
  return {
    previous: index > 0 ? insightsArticles[index - 1] : undefined,
    next: index >= 0 && index < insightsArticles.length - 1 ? insightsArticles[index + 1] : undefined,
  };
};

export const formatInsightDate = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

export const insightSeriesItems = insightsArticles.map((article) => ({
  part: article.part,
  title: article.title,
  shortTitle: article.cardTitle,
  href: insightHref(article),
}));

export type { InsightArticle } from './types';
export {
  SERIES_TITLE,
  SERIES_SHORT,
  SERIES_DESCRIPTION,
  SERIES_URL,
} from './types';
