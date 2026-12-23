import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Video } from 'lucide-react';
import {
  wasmanPart1Articles,
  wasmanPart2Articles,
  type WasManArticle,
} from '../../data/wasmanArticles';

const ArticleCard: React.FC<{ article: WasManArticle; tone: 'blue' | 'cyan' }> = ({ article, tone }) => {
  const styles =
    tone === 'blue'
      ? {
          card: 'border-gray-200 bg-white hover:border-[#1e6bb8]/40 dark:border-white/10 dark:bg-[#0a0a0a]',
          badge: 'bg-[#1e6bb8]/10 text-[#1e6bb8] dark:text-sky-300',
          title: 'group-hover:text-[#1e6bb8] dark:group-hover:text-sky-300',
          icon: 'text-[#1e6bb8]',
          link: 'text-[#1e6bb8] dark:text-sky-300',
        }
      : {
          card: 'border-cyan-200 bg-cyan-50/40 hover:border-cyan-400 dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]',
          badge: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
          title: 'group-hover:text-cyan-700 dark:group-hover:text-cyan-300',
          icon: 'text-cyan-600 dark:text-cyan-300',
          link: 'text-cyan-700 dark:text-cyan-300',
        };

  return (
    <Link
      to={article.href}
      className={`group flex flex-col rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-xl ${styles.card}`}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${styles.badge}`}>
          {article.label}
        </span>
        <BookOpen className={`h-4 w-4 ${styles.icon}`} />
      </div>
      <h3
        className={`mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition dark:text-white ${styles.title}`}
      >
        {article.title}
      </h3>
      <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">{article.summary}</p>
      <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${styles.link}`}>
        Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
};

const WasManSeriesArticles: React.FC = () => (
  <div className="px-5 pb-16 md:px-6 md:pb-24">
    <div className="mx-auto max-w-7xl">
      <section id="part-1" className="scroll-mt-28">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#1e6bb8] dark:text-sky-300">
            Part 1 · The operational case
          </p>
          <h2 className="mb-4 font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            Why unified security operations matter
          </h2>
          <p className="leading-relaxed text-gray-600 dark:text-slate-400">
            Explore the operational, technical and commercial questions behind unified security operations in Papua New
            Guinea. Part 1 covers the operational case, from fragmented systems and visibility gaps to the technologies that
            can bring security activities into one operational view.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {wasmanPart1Articles.map((article) => (
            <ArticleCard key={article.id} article={article} tone="blue" />
          ))}
        </div>
      </section>

      <section id="part-2" className="mt-16 scroll-mt-28 border-t border-gray-200 pt-14 dark:border-white/10">
        <div className="mb-8 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
            Part 2 · Connecting the technologies
          </p>
          <h2 className="mb-4 font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            From operational case to platform architecture
          </h2>
          <p className="leading-relaxed text-gray-600 dark:text-slate-400">
            Part 2 examines how the technologies behind unified security operations can be connected, governed and
            implemented, from system architecture and device management to monitoring, automation, security and cloud
            infrastructure.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {wasmanPart2Articles.map((article) => (
            <ArticleCard key={article.id} article={article} tone="cyan" />
          ))}
        </div>
      </section>

      <p className="mt-10 flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-slate-500">
        <Video className="h-4 w-4" /> Video walkthroughs and product images will be added to this series as they become
        available.
      </p>
    </div>
  </div>
);

export default WasManSeriesArticles;
