import React from 'react';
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
  ShieldCheck,
} from 'lucide-react';
import Seo from '../../components/Seo';
import SocialShare from '../../components/SocialShare';
import AiCybersecurityIllustration from '../../components/insights/AiCybersecurityIllustration';
import { InsightSectionRenderer } from '../../components/insights/InsightBlocks';
import { formatInsightDate } from '../../data/insights';
import {
  AI_CYBERSECURITY_CATEGORY,
  AI_CYBERSECURITY_TITLE,
  AI_CYBERSECURITY_URL,
  aiCybersecurityArticle,
} from '../../data/insights/aiCybersecurity';

const SITE_URL = 'https://dspng.tech';

const AiCybersecurityArticlePage: React.FC = () => {
  const article = aiCybersecurityArticle;
  const canonicalUrl = `${SITE_URL}${article.href}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: { '@type': 'Organization', name: article.author },
    publisher: {
      '@type': 'Organization',
      name: 'Deeps Systems',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo.jpg` },
    },
    image: `${SITE_URL}/assets/logo.jpg`,
    mainEntityOfPage: canonicalUrl,
    articleSection: article.category,
    keywords: article.keywords,
    isPartOf: { '@type': 'CollectionPage', name: 'Insights & Perspectives', url: `${SITE_URL}/insights` },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Insights & Perspectives', item: `${SITE_URL}/insights` },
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
        articleSection={article.category}
        tags={article.keywords}
        schema={[articleSchema, breadcrumbSchema]}
      />

      <header className="relative overflow-hidden bg-[#050b16] px-5 pb-14 pt-8 text-white md:px-6 md:pb-20 md:pt-12">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 0%, rgba(34,211,238,0.18), transparent 45%), radial-gradient(circle at 82% 100%, rgba(16,185,129,0.14), transparent 48%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-400">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="transition hover:text-cyan-300">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link to="/insights" className="transition hover:text-cyan-300">Insights &amp; Perspectives</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-white">{AI_CYBERSECURITY_TITLE}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">
                  <BookOpen className="h-3.5 w-3.5" /> Insights &amp; Perspectives
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                  <ShieldCheck className="h-3.5 w-3.5" /> {AI_CYBERSECURITY_CATEGORY}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300">
                  Commentary
                </span>
              </div>

              <h1 className="font-montserrat text-3xl font-extrabold leading-tight text-white md:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
                {article.subtitle}
              </p>

              <p className="mt-6 max-w-2xl border-l-2 border-cyan-400/60 pl-4 font-montserrat text-base font-semibold italic leading-relaxed text-cyan-100 md:text-lg">
                AI is the new reality. Cyber resilience must become the new organisational culture.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" /> {formatInsightDate(article.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4" /> {article.readingTime}
                </span>
                <span>{article.author} · Insights &amp; Perspectives</span>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl shadow-cyan-950/50">
                <AiCybersecurityIllustration className="h-full w-full" label={article.title} />
              </div>
              <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-[#0b1220]/90 px-4 py-3 shadow-xl backdrop-blur">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                  Publication topic
                </p>
                <p className="mt-1 text-sm font-bold leading-snug text-white">{AI_CYBERSECURITY_TITLE}</p>
              </div>
            </div>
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
                        className="group flex gap-2 text-sm font-semibold leading-snug text-gray-600 transition hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300"
                      >
                        <span className="mt-0.5 text-[10px] font-bold text-gray-400 group-hover:text-cyan-700 dark:text-slate-500">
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
                  to="/insights#ai-cybersecurity-guardrails"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 transition hover:text-cyan-900 dark:text-cyan-300 dark:hover:text-cyan-100"
                >
                  Topic overview <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          <article className="min-w-0 w-full max-w-3xl">
            <div className="space-y-5 text-base leading-relaxed text-gray-600 dark:text-slate-300">
              {article.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-2">
              {article.sections.map((section, index) => (
                <InsightSectionRenderer key={section.id} section={section} index={index} />
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5 dark:border-cyan-400/20 dark:bg-cyan-400/[0.06]">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-600/10 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <h2 className="text-base font-bold text-gray-900 dark:text-white">Key takeaways</h2>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {article.takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-gray-700 dark:text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <SocialShare
              url={canonicalUrl}
              title={`${article.title} — ${AI_CYBERSECURITY_TITLE}`}
              accent="blue"
              className="mt-8"
            />

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-xs leading-relaxed text-gray-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <p>
                This article is general commentary on cybersecurity and AI governance. It is not legal advice, a security
                audit or a guarantee of protection. Organisations should assess their own risks, obligations and controls.
              </p>
            </div>
          </article>
        </div>
      </div>

      <section aria-label="Article navigation" className="border-y border-gray-100 bg-gray-50 px-5 py-10 dark:border-white/10 dark:bg-white/[0.02] md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Link
            to="/insights#ai-cybersecurity-guardrails"
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-700 transition hover:text-cyan-600 dark:text-cyan-300 dark:hover:text-cyan-100"
          >
            <ArrowLeft className="h-4 w-4" /> Back to {AI_CYBERSECURITY_TITLE}
          </Link>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-100"
          >
            All insights <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="px-5 pb-20 pt-14 md:px-6 md:pb-28 md:pt-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-950 via-slate-950 to-emerald-950 px-6 py-14 text-white md:px-12 md:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-200">
              AI &amp; Cybersecurity
            </p>
            <h2 className="mb-4 font-montserrat text-3xl font-bold leading-tight md:text-5xl">
              Build the guardrails before the next incident.
            </h2>
            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-cyan-100 md:text-base">
              If you are reviewing AI use, third-party security or cyber resilience, Deeps Systems can help you turn the
              priorities in this article into a practical programme.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-cyan-950 transition hover:bg-cyan-50"
              >
                Talk to Deeps Systems <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={AI_CYBERSECURITY_URL}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <BookOpen className="h-4 w-4" /> Read the article again
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AiCybersecurityArticlePage;
