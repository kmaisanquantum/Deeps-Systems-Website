import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Camera,
  Check,
  FileText,
  MapPin,
  Monitor,
  ShieldCheck,
  Unplug,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import WasManMark from '../iot/WasManMark';

const fragmentedRows: { label: string; destination: string; icon: LucideIcon }[] = [
  { label: 'GPS tracking', destination: 'Separate application', icon: MapPin },
  { label: 'CCTV monitoring', destination: 'Separate application', icon: Camera },
  { label: 'Alarms', destination: 'Separate notification channel', icon: Bell },
  { label: 'Incident reports', destination: 'Separate records', icon: FileText },
];

const integrationSources: { label: string; icon: LucideIcon }[] = [
  { label: 'GPS', icon: MapPin },
  { label: 'CCTV', icon: Camera },
  { label: 'Alarms', icon: Bell },
  { label: 'Access', icon: ShieldCheck },
  { label: 'Incidents', icon: FileText },
];

const FragmentedVsUnifiedComparison: React.FC = () => (
  <figure className="w-full">
    <div className="overflow-hidden rounded-[1.75rem] border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/[0.03] sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#1e6bb8] dark:text-sky-300">Conceptual comparison</p>
        <span className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
          Not a product screenshot
        </span>
      </div>

      <div className="grid items-start gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-white p-4 dark:border-amber-500/20 dark:bg-[#0a0a0a]">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
                <Unplug className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-gray-900 dark:text-white">Fragmented environment</p>
                <p className="text-[10px] font-semibold text-gray-500 dark:text-slate-400">Multiple tools, separate views</p>
              </div>
            </div>
            <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-amber-700 dark:text-amber-300">
              Disconnected
            </span>
          </div>

          <div className="space-y-2">
            {fragmentedRows.map((row) => {
              const RowIcon = row.icon;
              return (
                <div
                  key={row.label}
                  className="flex items-center gap-2.5 rounded-xl border border-dashed border-amber-200 bg-amber-50/50 px-3 py-2.5 dark:border-amber-500/20 dark:bg-amber-500/5"
                >
                  <RowIcon className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
                  <span className="min-w-0 flex-1 text-[11px] font-bold text-gray-800 dark:text-slate-100">{row.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span className="w-[42%] text-right text-[9px] font-semibold leading-tight text-gray-500 dark:text-slate-400">
                    {row.destination}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-[9px] leading-relaxed text-gray-500 dark:text-slate-500">
            Information is assembled manually. A single event can require several applications, people and records.
          </p>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-white p-4 dark:border-sky-500/20 dark:bg-[#0a0a0a]">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1e6bb8]/10">
                <WasManMark className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-gray-900 dark:text-white">Unified integration vision</p>
                <p className="text-[10px] font-semibold text-gray-500 dark:text-slate-400">Compatible systems, one operational layer</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
              Connected
            </span>
          </div>

          <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#1e6bb8] dark:text-sky-300">
              Compatible technologies and information sources
            </p>
            <div className="flex flex-wrap gap-1.5">
              {integrationSources.map((source) => {
                const SourceIcon = source.icon;
                return (
                  <span
                    key={source.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-2.5 py-1 text-[9px] font-semibold text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                  >
                    <SourceIcon className="h-3 w-3 text-[#1e6bb8] dark:text-sky-300" /> {source.label}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center py-1.5">
            <ArrowDown className="h-4 w-4 text-sky-400" />
          </div>

          <div className="rounded-xl bg-gradient-to-r from-[#0b3a6f] to-[#1e6bb8] p-3 text-white">
            <div className="flex items-center gap-2">
              <WasManMark className="h-6 w-6" />
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em]">WasMan</p>
                <p className="text-[9px] text-sky-100">Integration and monitoring layer</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center py-1.5">
            <ArrowDown className="h-4 w-4 text-sky-400" />
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-500/20 dark:bg-emerald-500/5">
            <div className="flex items-center gap-2">
              <Monitor className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
              <div>
                <p className="text-[11px] font-bold text-gray-900 dark:text-white">Centralised monitoring environment</p>
                <p className="text-[9px] text-gray-600 dark:text-slate-400">A shared operational picture for the team</p>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['View events', 'Coordinate response', 'Keep records'].map((item) => (
                <span key={item} className="inline-flex items-center gap-1 text-[8px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <Check className="h-3 w-3" /> {item}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-3 text-[9px] leading-relaxed text-gray-500 dark:text-slate-500">
            Conceptual integration vision. Availability depends on compatible systems, site readiness, vendor access and solution design.
          </p>
        </div>
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual comparison of fragmented and integrated security environments. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default FragmentedVsUnifiedComparison;
