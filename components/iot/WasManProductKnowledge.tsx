import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Layers, Video } from 'lucide-react';
import WasManMark from './WasManMark';

const WasManProductKnowledge: React.FC = () => (
  <section id="wasman-product-knowledge" className="scroll-mt-28 bg-gray-50 px-5 py-16 dark:bg-white/[0.02] md:px-6 md:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#1e6bb8]">
          <WasManMark className="h-4 w-4" /> WasMan product knowledge
        </p>
        <h2 className="mb-4 font-montserrat text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
          Practical articles for security organisations
        </h2>
        <p className="leading-relaxed text-gray-600 dark:text-slate-400">
          Explore the operational, technical and commercial questions behind unified security operations in Papua New Guinea. Part 1
          covers the operational case; Part 2 begins with the platform architecture. Videos and product images will be added as the series
          develops.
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

        <Link
          to="/articles/unified-security-operations"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 03
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Unified Security Operations
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How land, marine and aerial security activities can come together in one operational view, and why a consolidated picture
            matters for management.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/gps-fleet-vehicle-tracking"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 04
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            GPS Fleet &amp; Vehicle Tracking
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How real-time vehicle visibility, movement history and operational accountability can support security fleets.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/boat-vessel-maritime-tracking"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 05
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Boat, Vessel &amp; Maritime Tracking
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How available vessel tracking information can support maritime visibility, movement history and centralised monitoring.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/coastal-sea-surveillance"
          className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/40 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">
              Part 1 · Topic 06
            </span>
            <BookOpen className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
            Coastal &amp; Sea Surveillance
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How available surveillance sources can improve visibility, coordination and coverage across coastal and maritime areas.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/cctv-ip-camera-integration"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 07
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            CCTV &amp; IP Camera Integration
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How existing CCTV infrastructure and IP cameras can be connected for centralised monitoring and remote visibility.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/smart-sensors-alarms-access-control"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 08
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Smart Sensors, Alarms &amp; Access Control
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How connected sensors, alarms and access control can improve situational awareness and incident response.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/drone-surveillance-aerial-monitoring"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 09
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Drone Surveillance &amp; Aerial Monitoring
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How aerial surveillance can extend visibility, support remote inspections and improve monitoring across large or difficult
            environments.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/articles/real-time-alerts-incident-management"
          className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#1e6bb8]/40 hover:shadow-xl dark:border-white/10 dark:bg-[#0a0a0a]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#1e6bb8]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Part 1 · Topic 10
            </span>
            <BookOpen className="h-4 w-4 text-[#1e6bb8]" />
          </div>
          <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-[#1e6bb8] dark:text-white dark:group-hover:text-sky-300">
            Real-Time Alerts &amp; Incident Management
          </h3>
          <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
            How connected monitoring, intelligent notifications and coordinated incident management can improve security response and
            accountability.
          </p>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1e6bb8] dark:text-sky-300">
            Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>

      <div className="mt-14 border-t border-gray-200 pt-10 dark:border-white/10">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
              <Layers className="h-3.5 w-3.5" /> Part 2 — Connecting the technologies
            </p>
            <h3 className="font-montserrat text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
              From operational case to platform architecture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-slate-400">
              Part 2 examines how the technologies behind unified security operations can be connected, governed and implemented.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">
            <BookOpen className="h-3.5 w-3.5" /> Part 2 · 1 article
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Link
            to="/articles/unified-security-surveillance-platform-connecting-technologies"
            className="group flex flex-col rounded-2xl border border-cyan-200 bg-cyan-50/40 p-6 transition hover:-translate-y-1 hover:border-cyan-400 hover:shadow-xl dark:border-cyan-500/20 dark:bg-cyan-500/[0.04]"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-300">
                Part 2 · Topic 01
              </span>
              <BookOpen className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
            </div>
            <h3 className="mb-2 font-montserrat text-xl font-bold leading-snug text-gray-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
              Unified Security Surveillance Platform – Connecting the Technologies
            </h3>
            <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 dark:text-slate-400">
              Understanding how multiple security technologies can be integrated into one centralised monitoring and management
              environment.
            </p>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>

      <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-gray-500 dark:text-slate-500">
        <Video className="h-4 w-4" /> Video walkthroughs and product images will be added to this series as they become available.
      </p>
    </div>
  </section>
);

export default WasManProductKnowledge;
