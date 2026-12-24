import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  Clock,
  Compass,
  Handshake,
  Lightbulb,
  MapPin,
  Network,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import Seo from '../components/Seo';
import InsightIllustration from '../components/insights/InsightIllustration';
import {
  SERIES_DESCRIPTION,
  SERIES_TITLE,
  SERIES_URL,
  formatInsightDate,
  insightsArticles,
  insightHref,
} from '../data/insights';
import {
  WASMAN_SERIES_DESCRIPTION,
  WASMAN_SERIES_TITLE,
  WASMAN_SERIES_URL,
  wasmanArticleCount,
  wasmanArticles,
  wasmanPart1Articles,
  wasmanPart2Articles,
} from '../data/wasmanArticles';
import {
  URBAN_SERIES_DESCRIPTION,
  URBAN_SERIES_TITLE,
  URBAN_SERIES_URL,
  urbanDevelopmentArticles,
} from '../data/insights/urbanDevelopment';
import {
  AI_CYBERSECURITY_CATEGORY,
  AI_CYBERSECURITY_DESCRIPTION,
  AI_CYBERSECURITY_TITLE,
  AI_CYBERSECURITY_URL,
  aiCybersecurityArticle,
} from '../data/insights/aiCybersecurity';

const SITE_URL = 'https://dspng.tech';

const themes = [
  { title: 'Reach', description: 'Taking justice beyond towns and cities.', icon: Compass },
  { title: 'Knowledge', description: 'Making legal information accessible to everyone.', icon: BookOpen },
  { title: 'Connection', description: 'Referral networks that link people to professionals.', icon: Network },
  { title: 'Protection', description: 'Safeguarding people at every step.', icon: ShieldCheck },
  { title: 'Collaboration', description: 'Public and private sectors working together.', icon: Handshake },
  { title: 'Inclusion', description: 'A justice system that leaves no one outside.', icon: Users },
];

const InsightsPage: React.FC = () => {
  const firstArticle = insightsArticles[0];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Insights & Perspectives',
    description:
      'Exploring ideas, perspectives and opportunities shaping the future of Papua New Guinea through technology, innovation, institutional development and collaboration.',
    url: `${SITE_URL}${SERIES_URL}`,
    isPartOf: { '@type': 'WebSite', name: 'Deeps Systems', url: `${SITE_URL}/` },
    mainEntity: [
      {
        '@type': 'CreativeWorkSeries',
        name: SERIES_TITLE,
        description: SERIES_DESCRIPTION,
        numberOfItems: insightsArticles.length,
        hasPart: insightsArticles.map((article) => ({
          '@type': 'Article',
          position: article.part,
          name: article.title,
          url: `${SITE_URL}${insightHref(article)}`,
          datePublished: article.publishedAt,
        })),
      },
      {
        '@type': 'CreativeWorkSeries',
        name: WASMAN_SERIES_TITLE,
        description: WASMAN_SERIES_DESCRIPTION,
        numberOfItems: wasmanArticleCount,
        hasPart: wasmanArticles.map((article) => ({
          '@type': 'Article',
          position: (article.part - 1) * 10 + article.number,
          name: article.title,
          url: `${SITE_URL}${article.href}`,
        })),
      },
      {
        '@type': 'CreativeWorkSeries',
        name: URBAN_SERIES_TITLE,
        description: URBAN_SERIES_DESCRIPTION,
        numberOfItems: urbanDevelopmentArticles.length,
        hasPart: urbanDevelopmentArticles.map((article) => ({
          '@type': 'Article',
          name: article.title,
          url: `${SITE_URL}${article.href}`,
        })),
      },
      {
        '@type': 'CreativeWorkSeries',
        name: AI_CYBERSECURITY_TITLE,
        description: AI_CYBERSECURITY_DESCRIPTION,
        numberOfItems: 1,
        hasPart: [
          {
            '@type': 'Article',
            name: aiCybersecurityArticle.title,
            url: `${SITE_URL}${aiCybersecurityArticle.href}`,
            datePublished: aiCybersecurityArticle.publishedAt,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-white pt-16 dark:bg-[#0a0a0a] sm:pt-24">
      <Seo
        title="Insights & Perspectives | Deeps Systems"
        description="Exploring ideas, perspectives and opportunities shaping the future of Papua New Guinea through technology, innovation, institutional development and collaboration."
        canonicalUrl={`${SITE_URL}${SERIES_URL}`}
        schema={schema}
      />

      <header className="relative overflow-hidden px-5 pb-16 pt-10 md:px-6 md:pb-24 md:pt-14">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-emerald-950/20 dark:via-[#0a0a0a] dark:to-sky-950/20" />
        <div className="absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" /> Thought leadership &amp; publications
              </span>
              <h1 className="mt-5 font-montserrat text-4xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-6xl">
                Insights &amp; Perspectives
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-slate-300 md:text-xl">
                Exploring ideas, perspectives and opportunities shaping the future of Papua New Guinea through technology,
                innovation, institutional development and collaboration.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {firstArticle && (
                  <Link
                    to={insightHref(firstArticle)}
                    className="inline-flex items-center gap-2 rounded-full quantum-gradient px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
                  >
                    Start with Part 1 <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
                <a
                  href="#featured-series"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-emerald-300"
                >
                  <BookOpen className="h-4 w-4" /> Explore the series
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-gray-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-emerald-600" /> 4 publication series
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-600" /> In-depth reading
                </span>
                <span className="inline-flex items-center gap-2">
                  <Scale className="h-4 w-4 text-emerald-600" /> Justice, security &amp; technology
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[1.75rem] shadow-2xl shadow-emerald-900/20 ring-1 ring-black/5 dark:ring-white/10">
                <InsightIllustration
                  hero="inclusive-system"
                  label="Digital transformation and access to justice in rural Papua New Guinea"
                  className="h-full w-full"
                />
              </div>
              <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 shadow-xl backdrop-blur dark:border-white/10 dark:bg-[#0d0d0d]/90">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
                  Featured publication series
                </p>
                <p className="mt-1 text-sm font-bold leading-snug text-gray-900 dark:text-white">{SERIES_TITLE}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="featured-series" className="scroll-mt-24 px-5 pb-4 pt-14 md:px-6 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 dark:border-white/10 dark:from-white/[0.04] dark:to-transparent md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-300">
                  Featured publication series
                </p>
                <h2 className="font-montserrat text-2xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-4xl">
                  {SERIES_TITLE}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-slate-300">
                  This ten-part series explores how digital transformation, innovation, partnerships and emerging technologies
                  can support the law and justice sector, particularly in rural and remote Papua New Guinea. Each article
                  examines a different building block — from legal information and referral networks to connectivity, records,
                  artificial intelligence, safeguarding and collaboration.
                </p>
                <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-slate-300">
                  The series is written for legal professionals, public institutions, community leaders, technology partners
                  and anyone interested in how technology can make justice more reachable, understandable and trustworthy. It
                  is intended to encourage constructive dialogue, not to promote a particular product or vendor.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {themes.map((theme) => (
                  <div
                    key={theme.title}
                    className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <theme.icon className="mb-2 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{theme.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{theme.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 md:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-300">
                The series
              </p>
              <h2 className="font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                All ten articles
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                Read the series in order or jump directly to a topic. Each article stands on its own and connects to the wider
                themes of the publication.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              <BookOpen className="h-4 w-4 text-emerald-600" /> Part 1–10
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {insightsArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 px-5 py-3 dark:border-white/10 dark:bg-white/[0.02]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                    Part {article.part} of 10
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400 dark:text-slate-500">
                    {article.focus}
                  </span>
                </div>
                <div className="flex flex-grow flex-col p-5">
                  <h3 className="mb-2 font-montserrat text-lg font-bold leading-snug text-gray-900 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                    {article.cardTitle}
                  </h3>
                  <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                    {article.cardSummary}
                  </p>
                  <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-gray-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" /> {formatInsightDate(article.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {article.readingTime}
                    </span>
                  </div>
                  <Link
                    to={insightHref(article)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 transition hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-100"
                  >
                    Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="urban-development-public-services"
        className="scroll-mt-24 border-y border-amber-100 bg-amber-50/60 px-5 py-14 dark:border-amber-400/10 dark:bg-amber-400/[0.04] md:px-6 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-300">
                New publication topic
              </p>
              <h2 className="font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                {URBAN_SERIES_TITLE}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                {URBAN_SERIES_DESCRIPTION}
              </p>
            </div>
            {urbanDevelopmentArticles[0] && (
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link
                  to={urbanDevelopmentArticles[0].href}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-amber-500"
                >
                  Read the article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>

          <div className="grid gap-5">
            {urbanDevelopmentArticles.map((article) => (
              <article
                key={article.id}
                className="group overflow-hidden rounded-2xl border border-amber-200 bg-white transition hover:border-amber-400 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-8">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800 dark:text-amber-300">
                        <Building2 className="h-3.5 w-3.5" /> {article.label}
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-600 dark:bg-white/5 dark:text-slate-300">
                        <MapPin className="h-3.5 w-3.5" /> Port Moresby
                      </span>
                    </div>
                    <h3 className="font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-amber-800 dark:text-white dark:group-hover:text-amber-200 md:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                      {article.summary}
                    </p>
                  </div>
                  <Link
                    to={article.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-700 transition hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-100"
                  >
                    Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="ai-cybersecurity-guardrails"
        className="scroll-mt-24 border-y border-slate-800 bg-[#050b16] px-5 py-14 text-white md:px-6 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
                New publication topic
              </p>
              <h2 className="font-montserrat text-3xl font-bold text-white md:text-4xl">
                {AI_CYBERSECURITY_TITLE}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                {AI_CYBERSECURITY_DESCRIPTION}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                to={AI_CYBERSECURITY_URL}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                Read the article <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]">
            <div className="grid gap-6 p-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:p-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                <ShieldCheck className="h-7 w-7" />
              </span>
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">
                    <ShieldCheck className="h-3.5 w-3.5" /> {AI_CYBERSECURITY_CATEGORY}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300">
                    Commentary
                  </span>
                </div>
                <h3 className="font-montserrat text-xl font-bold leading-snug text-white md:text-2xl">
                  {aiCybersecurityArticle.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
                  {aiCybersecurityArticle.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" /> {formatInsightDate(aiCybersecurityArticle.publishedAt)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> {aiCybersecurityArticle.readingTime}
                  </span>
                  <span>{aiCybersecurityArticle.author}</span>
                </div>
              </div>
              <Link
                to={AI_CYBERSECURITY_URL}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-300 transition hover:text-cyan-100"
              >
                Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="border-y border-gray-200 bg-gray-50 px-5 py-14 dark:border-white/10 dark:bg-white/[0.02] md:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-sky-700 dark:text-sky-300">
                Also in Insights &amp; Perspectives
              </p>
              <h2 className="font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                {WASMAN_SERIES_TITLE}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                {WASMAN_SERIES_DESCRIPTION} The series brings together {wasmanArticleCount} articles across two parts,
                from the operational case for integration to the platform architecture that connects security
                technologies.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                to={WASMAN_SERIES_URL}
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-sky-500"
              >
                View all {wasmanArticleCount} articles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/connected-solutions/wasman"
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-sky-300"
              >
                <Shield className="h-4 w-4" /> WasMan platform
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...wasmanPart1Articles.slice(0, 3), ...wasmanPart2Articles.slice(0, 3)].map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-sky-400 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between gap-3 border-b border-gray-100 bg-sky-50/60 px-5 py-3 dark:border-white/10 dark:bg-sky-500/[0.06]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
                    {article.label}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400 dark:text-slate-500">
                    {article.part === 1 ? 'Operational case' : 'Platform architecture'}
                  </span>
                </div>
                <div className="flex flex-grow flex-col p-5">
                  <h3 className="mb-2 font-montserrat text-lg font-bold leading-snug text-gray-900 transition group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                    {article.title}
                  </h3>
                  <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                    {article.summary}
                  </p>
                  <Link
                    to={article.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700 transition hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-100"
                  >
                    Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 md:px-6 md:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-900 px-6 py-14 text-white md:px-12 md:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-200">
              A platform for future publications
            </p>
            <h2 className="mb-4 font-montserrat text-3xl font-bold leading-tight md:text-5xl">
              A permanent space for knowledge-sharing.
            </h2>
            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-emerald-100 md:text-base">
              Insights &amp; Perspectives is designed to grow. The section now brings together the ten-part justice
              series, the WasMan Platform Articles, Urban Development &amp; Public Services and AI &amp; Cybersecurity
              Guardrails, and will continue to host future publications, research notes and perspectives on technology,
              institutional development and public innovation in Papua New Guinea.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-emerald-900 transition hover:bg-emerald-50"
              >
                Contact Deeps Systems <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Lightbulb className="h-4 w-4" /> Explore our solutions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsightsPage;
