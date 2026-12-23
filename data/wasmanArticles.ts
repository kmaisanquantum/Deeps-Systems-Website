import { part2Sequence } from './part2';

export interface WasManArticle {
  id: string;
  part: 1 | 2;
  number: number;
  label: string;
  title: string;
  shortTitle: string;
  summary: string;
  href: string;
}

export const WASMAN_SERIES_TITLE = 'WasMan Platform Articles';
export const WASMAN_SERIES_SHORT = 'WasMan Platform Articles';
export const WASMAN_SERIES_DESCRIPTION =
  'Practical articles for security organisations exploring the operational, technical and commercial questions behind unified security operations in Papua New Guinea.';
export const WASMAN_SERIES_URL = '/insights/wasman-platform-articles';

export const wasmanPart1Articles: WasManArticle[] = [
  {
    id: 'part1-01',
    part: 1,
    number: 1,
    label: 'Part 1 · Topic 01',
    title: 'Introducing a Unified Security & Surveillance Platform',
    shortTitle: 'Introducing Unified Security',
    summary: 'Why modern security operations need more than a collection of separate systems.',
    href: '/articles/introducing-unified-security-surveillance-platform',
  },
  {
    id: 'part1-02',
    part: 1,
    number: 2,
    label: 'Part 1 · Topic 02',
    title: 'The Problem of Fragmented Security Systems',
    shortTitle: 'Fragmented Security Systems',
    summary:
      'A closer look at the operational cost of disconnected security systems, and how to assess where integration could help.',
    href: '/articles/the-problem-of-fragmented-security-systems',
  },
  {
    id: 'part1-03',
    part: 1,
    number: 3,
    label: 'Part 1 · Topic 03',
    title: 'Unified Security Operations',
    shortTitle: 'Unified Security Operations',
    summary:
      'How land, marine and aerial security activities can come together in one operational view, and why a consolidated picture matters for management.',
    href: '/articles/unified-security-operations',
  },
  {
    id: 'part1-04',
    part: 1,
    number: 4,
    label: 'Part 1 · Topic 04',
    title: 'GPS Fleet & Vehicle Tracking',
    shortTitle: 'GPS Fleet & Vehicle Tracking',
    summary:
      'How real-time vehicle visibility, movement history and operational accountability can support security fleets.',
    href: '/articles/gps-fleet-vehicle-tracking',
  },
  {
    id: 'part1-05',
    part: 1,
    number: 5,
    label: 'Part 1 · Topic 05',
    title: 'Boat, Vessel & Maritime Tracking',
    shortTitle: 'Boat & Maritime Tracking',
    summary:
      'How available vessel tracking information can support maritime visibility, movement history and centralised monitoring.',
    href: '/articles/boat-vessel-maritime-tracking',
  },
  {
    id: 'part1-06',
    part: 1,
    number: 6,
    label: 'Part 1 · Topic 06',
    title: 'Coastal & Sea Surveillance',
    shortTitle: 'Coastal & Sea Surveillance',
    summary:
      'How available surveillance sources can improve visibility, coordination and coverage across coastal and maritime areas.',
    href: '/articles/coastal-sea-surveillance',
  },
  {
    id: 'part1-07',
    part: 1,
    number: 7,
    label: 'Part 1 · Topic 07',
    title: 'CCTV & IP Camera Integration',
    shortTitle: 'CCTV & IP Camera Integration',
    summary:
      'How existing CCTV infrastructure and IP cameras can be connected for centralised monitoring and remote visibility.',
    href: '/articles/cctv-ip-camera-integration',
  },
  {
    id: 'part1-08',
    part: 1,
    number: 8,
    label: 'Part 1 · Topic 08',
    title: 'Smart Sensors, Alarms & Access Control',
    shortTitle: 'Smart Sensors & Access Control',
    summary:
      'How connected sensors, alarms and access control can improve situational awareness and incident response.',
    href: '/articles/smart-sensors-alarms-access-control',
  },
  {
    id: 'part1-09',
    part: 1,
    number: 9,
    label: 'Part 1 · Topic 09',
    title: 'Drone Surveillance & Aerial Monitoring',
    shortTitle: 'Drone & Aerial Monitoring',
    summary:
      'How aerial surveillance can extend visibility, support remote inspections and improve monitoring across large or difficult environments.',
    href: '/articles/drone-surveillance-aerial-monitoring',
  },
  {
    id: 'part1-10',
    part: 1,
    number: 10,
    label: 'Part 1 · Topic 10',
    title: 'Real-Time Alerts & Incident Management',
    shortTitle: 'Real-Time Alerts & Incidents',
    summary:
      'How connected monitoring, intelligent notifications and coordinated incident management can improve security response and accountability.',
    href: '/articles/real-time-alerts-incident-management',
  },
];

export const wasmanPart2Articles: WasManArticle[] = part2Sequence.map((article, index) => ({
  id: `part2-${String(index + 1).padStart(2, '0')}`,
  part: 2,
  number: index + 1,
  label: article.cardLabel,
  title: article.title,
  shortTitle: article.title,
  summary: article.summary,
  href: article.to,
}));

export const wasmanArticles: WasManArticle[] = [...wasmanPart1Articles, ...wasmanPart2Articles];

export const wasmanArticleCount = wasmanArticles.length;

export const wasmanSeriesItems = wasmanArticles.map((article) => ({
  id: article.id,
  part: article.part,
  number: article.number,
  label: article.label,
  title: article.title,
  shortTitle: article.shortTitle,
  href: article.href,
}));
