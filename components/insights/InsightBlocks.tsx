import React from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Info,
  Quote as QuoteIcon,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { InsightBlock, InsightSection } from '../../data/insights/types';

const BlockCard: React.FC<{ title: string; description: string; icon: LucideIcon }> = ({
  title,
  description,
  icon: Icon,
}) => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
      <Icon className="h-5 w-5" />
    </span>
    <h4 className="text-sm font-bold leading-snug text-gray-900 dark:text-white">{title}</h4>
    <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-slate-400">{description}</p>
  </div>
);

export const InsightBlockRenderer: React.FC<{ block: InsightBlock }> = ({ block }) => {
  if (block.type === 'p') {
    return <p>{block.text}</p>;
  }

  if (block.type === 'subheading') {
    return (
      <h3 className="pt-2 font-montserrat text-lg font-bold text-gray-900 dark:text-white md:text-xl">
        {block.text}
      </h3>
    );
  }

  if (block.type === 'bullets') {
    return (
      <ul className="grid gap-2 sm:grid-cols-2">
        {block.items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 rounded-xl bg-gray-50 px-3 py-2 text-sm leading-relaxed dark:bg-white/[0.03]"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === 'numbered') {
    return (
      <ol className="space-y-2">
        {block.items.map((item, index) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-[11px] font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              {index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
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

  if (block.type === 'quote') {
    return (
      <blockquote className="relative rounded-2xl border-l-4 border-emerald-500 bg-emerald-50/60 px-5 py-4 dark:border-emerald-400/60 dark:bg-emerald-400/[0.06]">
        <QuoteIcon className="absolute right-4 top-4 h-6 w-6 text-emerald-500/30" aria-hidden="true" />
        <p className="font-montserrat text-lg font-semibold leading-relaxed text-emerald-900 dark:text-emerald-100">
          “{block.text}”
        </p>
        {block.attribution && (
          <footer className="mt-2 text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
            {block.attribution}
          </footer>
        )}
      </blockquote>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4" />
        </span>
        <h4 className="text-base font-bold text-gray-900 dark:text-white">{block.title}</h4>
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
};

export const InsightSectionRenderer: React.FC<{ section: InsightSection; index: number }> = ({
  section,
  index,
}) => (
  <section
    id={section.id}
    className="scroll-mt-28 border-b border-gray-100 py-10 first:pt-0 last:border-0 dark:border-white/10"
  >
    <div className="mb-3 flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-xs font-extrabold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
        {String(index + 1).padStart(2, '0')}
      </span>
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-300">
        {section.eyebrow}
      </p>
    </div>
    <h2 className="font-montserrat text-2xl font-bold leading-tight text-gray-900 dark:text-white md:text-3xl">
      {section.title}
    </h2>
    <div className="mt-5 space-y-5 text-base leading-relaxed text-gray-600 dark:text-slate-300">{section.blocks.map((block, blockIndex) => (
      <InsightBlockRenderer key={`${section.id}-${blockIndex}`} block={block} />
    ))}</div>
  </section>
);
