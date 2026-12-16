import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Video } from 'lucide-react';
import WasManMark from './WasManMark';
import WasManOperationsSpotlight from './WasManOperationsSpotlight';

const WasManProductKnowledge: React.FC = () => (
  <section id="wasman-product-knowledge" className="scroll-mt-28 bg-gray-50 px-5 py-16 dark:bg-white/[0.02] md:px-6 md:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#1e6bb8]">
          <WasManMark className="h-4 w-4" /> WasMan product knowledge
        </p>
        <h2 className="mb-4 font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
          Practical articles and working prototypes
        </h2>
        <p className="leading-relaxed text-gray-600 dark:text-slate-400">
          Explore the operational, technical and commercial questions behind unified security operations in Papua New Guinea. The series
          includes written articles and the working WasMan operations prototype.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/articles/introducing-unified-security-surveillance-platform"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 01
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Introducing a Unified Security &amp; Surveillance Platform
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            Why modern security operations need more than a collection of separate systems.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/the-problem-of-fragmented-security-systems"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 02
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            The Problem of Fragmented Security Systems
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            A closer look at the operational cost of disconnected security systems, and how to assess where integration could help.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>

      <div className="mt-4">
        <WasManOperationsSpotlight embedded />
      </div>

      <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-slate-500">
        <Video className="h-4 w-4" /> Video walkthroughs and product images will be added to this series as they become available.
      </p>
    </div>
  </section>
);

export default WasManProductKnowledge;
