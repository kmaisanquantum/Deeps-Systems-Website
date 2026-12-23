import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Info,
  Linkedin,
  Link2,
  Mail,
  Twitter,
} from 'lucide-react';
import Seo from '../Seo';
import InsightIllustration from './InsightIllustration';
import { InsightSectionRenderer } from './InsightBlocks';
import {
  SERIES_TITLE,
  SERIES_URL,
  formatInsightDate,
  getAdjacentInsights,
  getInsightByPart,
  insightHref,
} from '../../data/insights';
import type { InsightArticle } from '../../data/insights';

interface InsightsLayoutProps {
  article: InsightArticle;
  children?: React.ReactNode;
}

const SITE_URL = 'https://dspng.tech';

const InsightsLayout: React.FC<InsightsLayoutProps> = ({ article }) => {
  const [copied, setCopied] = useState(false);
  const { previous, next } = getAdjacentInsights(article.part);
  const related = article.related
    .map((part) => getInsightByPart(part))
    .filter((item): item is InsightArticle => Boolean(item));
  const canonicalUrl = `${SITE_URL}${insightHref(article)}`;
  const shareText = encodeURIComponent(`${article.title} — ${SERIES_TITLE}`);
  const shareUrl = encodeURIComponent(canonicalUrl);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: { '@type': 'Organization', name: 'Deeps Systems' },
    publisher: {
      '@type': 'Organization',
      name: 'Deeps Systems',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo.jpg` },
    },
    image: `${SITE_URL}/assets/logo.jpg`,
    mainEntityOfPage: canonicalUrl,
    articleSection: `Part ${article.part} of 10`,
    keywords: ['Access to justice', 'Digital transformation', 'Papua New Guinea', article.focus],
    isPartOf: { '@type': 'CreativeWorkSeries', name: SERIES_TITLE, url: `${SITE_URL}${SERIES_URL}` },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Insights & Perspectives', item: `${SITE_URL}${SERIES_URL}` },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <div className="bg-white pt-16 dark:bg-[#0a0a0a] sm:pt-24">
      <Seo
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalUrl={canonicalUrl}
        type="article"
        publishedTime={article.publishedAt}
        articleSection={SERIES_TITLE}
        tags={['Access to justice', 'Digital transformation', 'Papua New Guinea', article.focus]}
        schema={[articleSchema, breadcrumbSchema]}
      />

      <header className="relative overflow-hidden px-5 pb-12 pt-8 md:px-6 md:pb-16 md:pt-12">
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-gradient-to-br from-emerald-400/15 to-sky-500/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gradient-to-br from-blue-400/10 to-emerald-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-gray-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="transition hover:text-emerald-600">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link to={SERIES_URL} className="transition hover:text-emerald-600">Insights &amp; Perspectives</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-gray-900 dark:text-white">Part {article.part}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <BookOpen className="h-3.5 w-3.5" /> Insights &amp; Perspectives
                </span>
                <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  Part {article.part} of 10
                </span>
                <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
                  {article.focus}
                </span>
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300">
                {SERIES_TITLE}
              </p>
              <h1 className="font-montserrat text-3xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-slate-300 md:text-xl">
                {article.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" /> {formatInsightDate(article.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4" /> {article.readingTime}
                </span>
                <span>Deeps Systems · Insights &amp; Perspectives</span>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[1.75rem] shadow-2xl shadow-emerald-900/20 ring-1 ring-black/5 dark:ring-white/10">
                <InsightIllustration hero={article.hero} label={article.title} className="h-full w-full" />
              </div>
            </div>
          </div>

          <div className="mt-10">
            <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-400">
              <span>Series progress</span>
              <span>Part {article.part} of 10</span>
            </div>
            <nav className="flex gap-1.5" aria-label="Series progress">
              {Array.from({ length: 10 }, (_, index) => {
                const partNumber = index + 1;
                const item = getInsightByPart(partNumber);
                const isCurrent = partNumber === article.part;
                const isComplete = partNumber < article.part;
                return (
                  <Link
                    key={partNumber}
                    to={item ? insightHref(item) : SERIES_URL}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`Part ${partNumber}${isCurrent ? ' (current)' : ''}`}
                    className={`group flex-1 ${isCurrent ? '' : 'opacity-90'}`}
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-colors ${
                        isCurrent
                          ? 'bg-emerald-600 dark:bg-emerald-400'
                          : isComplete
                            ? 'bg-emerald-300 dark:bg-emerald-500/40'
                            : 'bg-gray-200 group-hover:bg-emerald-300 dark:bg-white/10 dark:group-hover:bg-emerald-500/40'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <div className="px-5 pb-16 md:px-6 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-400">
                In this article
              </p>
              <nav aria-label="Article contents">
                <ol className="space-y-2">
                  {article.sections.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex gap-2 text-sm font-semibold leading-snug text-gray-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300"
                      >
                        <span className="mt-0.5 text-[10px] font-bold text-gray-400 group-hover:text-emerald-600 dark:text-slate-500">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="mt-5 border-t border-gray-200 pt-4 dark:border-white/10">
                <Link
                  to={SERIES_URL}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 transition hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-100"
                >
                  All articles <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          <article className="min-w-0 w-full max-w-3xl">
            {article.sections.map((section, index) => (
              <InsightSectionRenderer key={section.id} section={section} index={index} />
            ))}

            <div className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-400/20 dark:bg-emerald-400/[0.06]">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <BookOpen className="h-4 w-4" />
                </span>
                <h2 className="text-base font-bold text-gray-900 dark:text-white">Key takeaways</h2>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {article.takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-gray-700 dark:text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-gray-200 pt-6 dark:border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-slate-400">
                Share this article
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/10 dark:text-slate-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/10 dark:text-slate-400"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${shareUrl}`}
                aria-label="Share by email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/10 dark:text-slate-400"
              >
                <Mail className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={copyLink}
                aria-label={copied ? 'Link copied' : 'Copy link to this article'}
                className="flex h-9 items-center gap-2 rounded-full border border-gray-200 px-3 text-xs font-bold text-gray-500 transition hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/10 dark:text-slate-400"
              >
                {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-xs leading-relaxed text-gray-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <p>
                Insights &amp; Perspectives articles share general commentary and ideas. They are not legal advice and do not
                replace the guidance of a qualified legal professional. Views are presented to encourage constructive dialogue.
              </p>
            </div>
          </article>
        </div>
      </div>

      <section aria-label="Article navigation" className="border-y border-gray-100 bg-gray-50 px-5 py-10 dark:border-white/10 dark:bg-white/[0.02] md:px-6">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
          {previous ? (
            <Link
              to={insightHref(previous)}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500 dark:text-slate-400">
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" /> Previous article
              </span>
              <span className="text-sm font-bold leading-snug text-gray-900 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                {previous.cardTitle}
              </span>
              <span className="mt-1 text-xs text-gray-500 dark:text-slate-400">Part {previous.part} of 10</span>
            </Link>
          ) : (
            <div className="hidden rounded-2xl border border-dashed border-gray-200 p-5 text-xs font-semibold text-gray-400 dark:border-white/10 dark:text-slate-500 md:flex md:items-center">
              You are at the start of the series.
            </div>
          )}

          <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center dark:border-emerald-400/20 dark:bg-emerald-400/[0.06]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-300">
              Part {article.part} of 10
            </span>
            <Link
              to={SERIES_URL}
              className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 transition hover:text-emerald-600 dark:text-emerald-200"
            >
              Series index <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {next ? (
            <Link
              to={insightHref(next)}
              className="group flex flex-col items-end rounded-2xl border border-gray-200 bg-white p-5 text-right transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500 dark:text-slate-400">
                Next article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
              <span className="text-sm font-bold leading-snug text-gray-900 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                {next.cardTitle}
              </span>
              <span className="mt-1 text-xs text-gray-500 dark:text-slate-400">Part {next.part} of 10</span>
            </Link>
          ) : (
            <div className="flex flex-col items-end justify-center rounded-2xl border border-dashed border-gray-200 p-5 text-right text-xs font-semibold text-gray-400 dark:border-white/10 dark:text-slate-500">
              You have reached the end of the series.
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="px-5 py-14 md:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-300">
              Related reading
            </p>
            <h2 className="mb-8 font-montserrat text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
              Continue exploring the series
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={insightHref(item)}
                  className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="mb-3 inline-flex w-fit items-center rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                    Part {item.part}
                  </span>
                  <h3 className="mb-2 font-montserrat text-lg font-bold leading-snug text-gray-900 transition group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                    {item.cardTitle}
                  </h3>
                  <p className="mb-4 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                    {item.cardSummary}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
                    Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 pb-20 md:px-6 md:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-900 px-6 py-14 text-white md:px-12 md:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-200">
              Insights &amp; Perspectives
            </p>
            <h2 className="mb-4 font-montserrat text-3xl font-bold leading-tight md:text-5xl">
              Join the conversation on digital justice.
            </h2>
            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-emerald-100 md:text-base">
              This series is intended to encourage constructive dialogue among government, legal professionals, communities,
              technology partners and development partners. If you would like to share a perspective or discuss collaboration,
              get in touch.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-emerald-900 transition hover:bg-emerald-50"
              >
                Contact Deeps Systems <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={SERIES_URL}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <BookOpen className="h-4 w-4" /> Back to Insights
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsightsLayout;
