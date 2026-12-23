import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Linkedin, Mail, Twitter } from 'lucide-react';
import Seo from '../Seo';
import WasManMark from '../iot/WasManMark';

export interface ArticleContentLink {
  id: string;
  label: string;
}

interface ArticleLayoutProps {
  partLabel: string;
  topicLabel: string;
  title: string;
  subtitle: string;
  tagline: string;
  contents: ArticleContentLink[];
  heroVisual: React.ReactNode;
  children: React.ReactNode;
  related: React.ReactNode;
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
    imageUrl?: string;
    schema?: object;
  };
}

const ArticleLayout: React.FC<ArticleLayoutProps> = ({
  partLabel,
  topicLabel,
  title,
  subtitle,
  tagline,
  contents,
  heroVisual,
  children,
  related,
  seo,
}) => {
  const shareText = encodeURIComponent(title);
  const shareUrl = encodeURIComponent(seo.canonicalUrl);

  return (
    <div className="bg-white pt-16 dark:bg-[#0a0a0a] sm:pt-24">
      <Seo
        title={seo.title}
        description={seo.description}
        canonicalUrl={seo.canonicalUrl}
        imageUrl={seo.imageUrl}
        type="article"
        schema={seo.schema}
      />

      <header className="relative overflow-hidden px-5 pb-14 pt-8 md:px-6 md:pb-20 md:pt-12">
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-gradient-to-br from-sky-400/15 to-blue-600/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-gray-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="transition hover:text-[#1e6bb8]">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <span>Connected Solutions</span>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link to="/connected-solutions/wasman" className="transition hover:text-[#1e6bb8]">WasMan</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li>
                <Link to="/insights/wasman-platform-articles" className="transition hover:text-[#1e6bb8]">
                  WasMan Platform Articles
                </Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="text-gray-900 dark:text-white">{title}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <Link
                  to="/insights/wasman-platform-articles"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1e6bb8]/20 bg-[#1e6bb8]/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1e6bb8] transition hover:bg-[#1e6bb8]/10"
                >
                  <WasManMark className="h-4 w-4" /> WasMan Platform Articles
                </Link>
                <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  {partLabel}
                </span>
                <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
                  {topicLabel}
                </span>
              </div>

              <h1 className="font-montserrat text-4xl font-extrabold leading-tight text-gray-900 dark:text-white md:text-6xl">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-slate-300 md:text-xl">
                {subtitle}
              </p>

              <div className="mt-7 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 px-5 py-4 dark:border-white/10 dark:from-white/5 dark:to-white/[0.02]">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1e6bb8]">WasMan tagline</p>
                <p className="mt-1 font-montserrat text-lg font-extrabold leading-snug text-[#0b3a6f] dark:text-sky-100">
                  {tagline}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <WasManMark className="h-4 w-4" /> Deeps Systems · WasMan
                </span>
                <span>{partLabel}</span>
                <span>{topicLabel}</span>
              </div>
            </div>

            <div>{heroVisual}</div>
          </div>
        </div>
      </header>

      <div className="px-5 pb-20 md:px-6 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-slate-400">In this article</p>
              <nav aria-label="Article contents">
                <ol className="space-y-2">
                  {contents.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex gap-2 text-sm font-semibold leading-snug text-gray-600 transition hover:text-[#1e6bb8] dark:text-slate-300 dark:hover:text-sky-300"
                      >
                        <span className="mt-0.5 text-[10px] font-bold text-gray-400 group-hover:text-[#1e6bb8] dark:text-slate-500">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="mt-5 border-t border-gray-200 pt-4 dark:border-white/10">
                <Link
                  to="/connected-solutions/wasman"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] transition hover:text-[#0b3a6f] dark:text-sky-300"
                >
                  Back to WasMan <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          <article className="min-w-0 w-full max-w-3xl">
            {children}

            <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-gray-200 pt-6 dark:border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-slate-400">Share this article</span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-[#1e6bb8]/40 hover:text-[#1e6bb8] dark:border-white/10 dark:text-slate-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Share on X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-[#1e6bb8]/40 hover:text-[#1e6bb8] dark:border-white/10 dark:text-slate-400"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={`mailto:?subject=${shareText}&body=${shareUrl}`}
                aria-label="Share by email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-[#1e6bb8]/40 hover:text-[#1e6bb8] dark:border-white/10 dark:text-slate-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      </div>

      <section className="bg-gray-50 px-5 py-16 dark:bg-white/[0.02] md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#1e6bb8]">WasMan Platform Articles</p>
          <h2 className="mb-4 font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">Continue the series</h2>
          <p className="mb-8 max-w-2xl leading-relaxed text-gray-600 dark:text-slate-400">
            The series explores the operational, technical and commercial questions behind unified security operations in Papua New Guinea.
          </p>
          {related}
        </div>
      </section>

      <section className="px-5 pb-20 md:px-6 md:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#0b3a6f] px-6 py-14 text-white md:px-12 md:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-sky-200">For feedback, partnerships and enquiries</p>
            <h2 className="mb-4 font-montserrat text-3xl font-bold leading-tight md:text-5xl">
              Help shape the next WasMan conversation.
            </h2>
            <p className="mb-6 max-w-2xl text-sm leading-relaxed text-blue-100 md:text-base">
              WasMan is being developed as a platform for security organisations in Papua New Guinea. We welcome input from
              security companies, technology providers and industry professionals. If you operate in PNG and want to discuss an
              integration challenge, a partnership or a pilot project, get in touch.
            </p>
            <div className="mb-8 flex flex-wrap gap-3">
              <a
                href="mailto:wokman@dspng.tech"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#0b3a6f] transition hover:bg-blue-50"
              >
                <Mail className="h-4 w-4" /> wokman@dspng.tech
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Contact Deeps Systems <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="text-xs leading-relaxed text-blue-200">
              Please note: WasMan is a security and surveillance technology integration platform. This article describes the platform vision
              and intended integration areas. It does not confirm that every integration is currently available, certified or deployed.
              Capability status is confirmed during solution design.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArticleLayout;
