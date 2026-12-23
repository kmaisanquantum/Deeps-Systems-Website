import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, Info } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ArticleLayout from '../../components/articles/ArticleLayout';
import Part2TopicIllustration from '../../components/articles/Part2TopicIllustration';
import { part2Sequence } from '../../data/part2';
import type { Part2Article, Part2Block, Part2SequenceItem } from '../../data/part2';

const ArticleSection: React.FC<{
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}> = ({ id, number, eyebrow, title, children }) => (
  <section id={id} className="scroll-mt-28 border-b border-gray-100 py-10 first:pt-0 last:border-0 dark:border-white/10">
    <div className="mb-3 flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1e6bb8]/10 text-xs font-extrabold text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
        {number}
      </span>
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1e6bb8] dark:text-sky-300">{eyebrow}</p>
    </div>
    <h2 className="font-montserrat text-2xl font-bold leading-tight text-gray-900 dark:text-white md:text-3xl">{title}</h2>
    <div className="mt-5 space-y-5 text-base leading-relaxed text-gray-600 dark:text-slate-300">{children}</div>
  </section>
);

const BlockCard: React.FC<{ title: string; description: string; icon: LucideIcon }> = ({
  title,
  description,
  icon: Icon,
}) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
      <Icon className="h-5 w-5" />
    </span>
    <h3 className="text-sm font-bold leading-snug text-gray-900 dark:text-white">{title}</h3>
    <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{description}</p>
  </div>
);

const BlockRenderer: React.FC<{ block: Part2Block }> = ({ block }) => {
  if (block.type === 'p') {
    return <p>{block.text}</p>;
  }

  if (block.type === 'bullets') {
    return (
      <ul className="grid gap-2 sm:grid-cols-2">
        {block.items.map((item) => (
          <li key={item} className="flex items-start gap-2 rounded-xl bg-gray-50 px-3 py-2 text-sm leading-relaxed dark:bg-white/[0.03]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === 'cards') {
    return (
      <div className={`grid gap-3 ${block.columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {block.items.map((item) => (
          <BlockCard key={item.title} {...item} />
        ))}
      </div>
    );
  }

  if (block.type === 'callout') {
    const tone = block.tone ?? 'info';
    const styles = {
      info: 'border-blue-100 bg-blue-50/70 text-[#0b3a6f] dark:border-sky-400/20 dark:bg-sky-400/[0.06] dark:text-sky-100',
      warning: 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/[0.06] dark:text-amber-100',
      success: 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-400/[0.06] dark:text-emerald-100',
    }[tone];
    const ToneIcon = tone === 'warning' ? AlertTriangle : tone === 'success' ? CheckCircle2 : Info;
    return (
      <div className={`flex items-start gap-3 rounded-2xl border p-4 ${styles}`}>
        <ToneIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <p className="text-sm font-bold">{block.title}</p>
          <p className="mt-1 text-sm leading-relaxed opacity-90">{block.text}</p>
        </div>
      </div>
    );
  }

  if (block.type === 'checklist') {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
            <CheckCircle2 className="h-4 w-4" />
          </span>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">{block.title}</h3>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {block.note && <p className="mt-4 text-xs leading-relaxed text-gray-500 dark:text-slate-400">{block.note}</p>}
      </div>
    );
  }

  if (block.type === 'steps') {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {block.items.map((item, index) => (
          <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1e6bb8]/10 text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
                <item.icon className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500">0{index + 1}</span>
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">{item.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {block.items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full bg-[#1e6bb8]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1e6bb8] dark:bg-sky-400/10 dark:text-sky-300">
              {item.phase}
            </span>
            <item.icon className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          </div>
          <h3 className="text-sm font-bold text-gray-900 dark:text-white">{item.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

const SequenceCard: React.FC<{
  item: Part2SequenceItem;
  direction: 'previous' | 'next';
}> = ({ item, direction }) => {
  const isPrevious = direction === 'previous';
  const Icon = isPrevious ? ArrowLeft : ArrowRight;
  return (
    <Link
      to={item.to}
      className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/40 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
          {isPrevious ? 'Previous' : 'Next'} · Topic {item.topic}
        </span>
        <Icon className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-0.5 dark:text-cyan-300" />
      </div>
      <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
        {item.title}
      </h3>
      <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">{item.summary}</p>
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
        Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
};

const Part2ArticlePage: React.FC<{ article: Part2Article }> = ({ article }) => {
  const contents = article.sections.map((item) => ({ id: item.id, label: item.title }));
  const index = part2Sequence.findIndex((item) => item.to === `/articles/${article.slug}`);
  const previous = index > 0 ? part2Sequence[index - 1] : undefined;
  const next = index >= 0 && index < part2Sequence.length - 1 ? part2Sequence[index + 1] : undefined;
  const canonicalUrl = `https://dspng.tech/articles/${article.slug}`;

  return (
    <ArticleLayout
      partLabel="Part 2 — Connecting the technologies"
      topicLabel={article.cardLabel}
      title={article.title}
      subtitle={article.subtitle}
      tagline="One Platform. One Dashboard. Complete Security Visibility."
      contents={contents}
      heroVisual={<Part2TopicIllustration {...article.visual} />}
      related={
        <div className="grid gap-4 md:grid-cols-2">
          {previous && <SequenceCard item={previous} direction="previous" />}
          {next ? (
            <SequenceCard item={next} direction="next" />
          ) : (
            <Link
              to="/insights/wasman-platform-articles"
              className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/40 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
                  Part 2 complete
                </span>
                <ArrowRight className="h-4 w-4 text-cyan-600 transition group-hover:translate-x-1 dark:text-cyan-300" />
              </div>
              <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
                WasMan Platform Articles
              </h3>
              <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
                Return to the WasMan Platform Articles overview to revisit Part 1 and the complete Part 2 technology
                series.
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
                Back to WasMan articles <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          )}
        </div>
      }
      seo={{
        title: article.seoTitle,
        description: article.seoDescription,
        canonicalUrl,
        schema: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.seoDescription,
          author: {
            '@type': 'Organization',
            name: 'Deeps Systems',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Deeps Systems',
            url: 'https://dspng.tech',
          },
          mainEntityOfPage: canonicalUrl,
          about: [article.title, 'Unified security platform', 'Security integration', 'Papua New Guinea'],
          articleSection: 'Part 2 — Connecting the technologies',
          isPartOf: {
            '@type': 'CreativeWorkSeries',
            name: 'WasMan Platform Articles',
          },
        },
      }}
    >
      {article.sections.map((item) => (
        <ArticleSection key={item.id} id={item.id} number={item.number} eyebrow={item.eyebrow} title={item.title}>
          {item.blocks.map((block, blockIndex) => (
            <BlockRenderer key={`${item.id}-${blockIndex}`} block={block} />
          ))}
        </ArticleSection>
      ))}

      <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#1e6bb8] dark:text-sky-300" />
          <h2 className="text-base font-bold text-gray-900 dark:text-white">Related reading</h2>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {article.related.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="group flex items-start justify-between gap-3 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-gray-700 transition hover:text-[#1e6bb8] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-sky-300"
            >
              <span>{link.label}</span>
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-400/20 dark:bg-amber-400/[0.06]">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" />
          <div>
            <p className="text-sm font-bold text-amber-900 dark:text-amber-100">Capability status</p>
            <p className="mt-1 text-sm leading-relaxed text-amber-900/80 dark:text-amber-100/80">
              This article describes platform concepts, potential integration approaches and implementation considerations. It does not
              confirm that every device, protocol, vendor or third-party service is currently integrated. Compatibility and availability
              are confirmed during solution design and testing.
            </p>
          </div>
        </div>
      </div>
    </ArticleLayout>
  );
};

export default Part2ArticlePage;
