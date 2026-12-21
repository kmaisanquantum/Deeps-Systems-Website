import type { Part2Article, Part2Block, Part2SequenceItem } from './types';
import topic22 from './topic22';
import topic23 from './topic23';
import topic24 from './topic24';
import topic25 from './topic25';
import topic26 from './topic26';
import topic27 from './topic27';
import topic28 from './topic28';
import topic29 from './topic29';
import topic210 from './topic210';

export const part2Articles: Part2Article[] = [
  topic22,
  topic23,
  topic24,
  topic25,
  topic26,
  topic27,
  topic28,
  topic29,
  topic210,
];

export const part2Sequence: Part2SequenceItem[] = [
  {
    topic: '2.1',
    cardLabel: 'Part 2 · Topic 01',
    title: 'Unified Security Surveillance Platform – Connecting the Technologies',
    summary:
      'Understanding how multiple security technologies can be integrated into one centralised monitoring and management environment.',
    to: '/articles/unified-security-surveillance-platform-connecting-technologies',
  },
  ...part2Articles.map((article) => ({
    topic: article.topic,
    cardLabel: article.cardLabel,
    title: article.cardTitle,
    summary: article.cardSummary,
    to: `/articles/${article.slug}`,
  })),
];

export type { Part2Article, Part2Block, Part2SequenceItem };
