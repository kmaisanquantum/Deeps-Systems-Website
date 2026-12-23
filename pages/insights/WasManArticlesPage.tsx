import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Layers, ShieldCheck } from 'lucide-react';
import Seo from '../../components/Seo';
import WasManMark from '../../components/iot/WasManMark';
import WasManSeriesArticles from '../../components/insights/WasManSeriesArticles';
import {
  WASMAN_SERIES_DESCRIPTION,
  WASMAN_SERIES_TITLE,
  WASMAN_SERIES_URL,
  wasmanArticleCount,
  wasmanArticles,
  wasmanPart1Articles,
  wasmanPart2Articles,
} from '../../data/wasmanArticles';

const SITE_URL = 'https://dspng.tech';

const WasManArticlesPage: React.FC = () => {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${WASMAN_SERIES_TITLE} | Insights & Perspectives`,
      description: WASMAN_SERIES_DESCRIPTION,
      url: `${SITE_URL}${WASMAN_SERIES_URL}`,
      isPartOf: { '@type': 'WebSite', name: 'Deeps Systems', url: `${SITE_URL}/` },
      mainEntity: {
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
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Insights & Perspectives',
          item: `${SITE_URL}/insights`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: WASMAN_SERIES_TITLE,
          item: `${SITE_URL}${WASMAN_SERIES_URL}`,
        },
      ],
    },
  ];

  return (
    <div className="bg-white pt-16 dark:bg-[#0a0a0a] sm:pt-24">
      <Seo
        title={`${WASMAN_SERIES_TITLE} | Insights & Perspectives | Deeps Systems`}
        description={WASMAN_SERIES_DESCRIPTION}
        canonicalUrl={`${SITE_URL}${WASMAN_SERIES_URL}`}
        schema={schema}
      />

      <header className="relative overflow-hidden px-5 pb-14 pt-10 md:px-6 md:pb-20 md:pt-14">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-sky-950/20 dark:via-[#0a0a0a] dark:to-emerald-950/20" />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-gray-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="transition hover:text-emerald-700 dark:hover:text-emerald-300">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link to="/insights" className="transition hover:text-emerald-700 dark:hover:text-emerald-300">
                  Insights &amp; Perspectives
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-gray-900 dark:text-white">
                {WASMAN_SERIES_TITLE}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300">
                <Layers className="h-3.5 w-3.5" /> Publication series · Part 1 &amp; Part 2
              </span>
              <h1 className="mt-5 font-montserrat text-4xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-6xl">
                {WASMAN_SERIES_TITLE}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-slate-300 md:text-xl">
                {WASMAN_SERIES_DESCRIPTION}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#part-1"
                  className="inline-flex items-center gap-2 rounded-full quantum-gradient px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
                >
                  Start with Part 1 <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-emerald-300"
                >
                  <BookOpen className="h-4 w-4" /> Back to Insights
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-gray-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-sky-600" /> {wasmanArticleCount} articles
                </span>
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 text-sky-600" /> Part 1 &amp; Part 2
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-sky-600" /> Security &amp; surveillance focus
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[1.75rem] border border-sky-200 bg-gradient-to-br from-[#0b3a6f] via-[#12558f] to-[#1e6bb8] p-8 text-white shadow-2xl shadow-sky-900/20 dark:border-white/10">
                <div className="flex items-center gap-4">
                  <WasManMark className="h-16 w-16 shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-200">WasMan</p>
                    <p className="mt-1 font-montserrat text-2xl font-extrabold leading-tight">
                      Unified Security &amp; Surveillance Platform
                    </p>
                  </div>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-sky-100">
                  The articles in this series explore the platform vision, the operational case for integration, and the
                  technologies that connect security operations across land, sea and air.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <p className="font-montserrat text-2xl font-extrabold">{wasmanPart1Articles.length}</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-200">
                      Part 1 articles
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <p className="font-montserrat text-2xl font-extrabold">{wasmanPart2Articles.length}</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-200">
                      Part 2 articles
                    </p>
                  </div>
                </div>
                <Link
                  to="/connected-solutions/wasman"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-100 transition hover:text-white"
                >
                  Explore the WasMan platform <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <WasManSeriesArticles />
    </div>
  );
};

export default WasManArticlesPage;
