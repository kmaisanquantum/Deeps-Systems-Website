import React from 'react';
import {
  AlertTriangle,
  Bell,
  Camera,
  FileText,
  MapPin,
  Monitor,
  ShieldCheck,
  Unplug,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const disconnectedSystems: {
  label: string;
  detail: string;
  status: string;
  icon: LucideIcon;
  accent: string;
  iconColor: string;
}[] = [
  {
    label: 'GPS tracking',
    detail: 'Vehicle and patrol locations',
    status: 'Separate app',
    icon: MapPin,
    accent: 'border-sky-300/15 bg-sky-400/[0.06]',
    iconColor: 'text-sky-300',
  },
  {
    label: 'CCTV monitoring',
    detail: 'Camera feeds and recordings',
    status: 'Separate app',
    icon: Camera,
    accent: 'border-violet-300/15 bg-violet-400/[0.06]',
    iconColor: 'text-violet-300',
  },
  {
    label: 'Access control',
    detail: 'Doors, gates and restricted areas',
    status: 'Separate system',
    icon: ShieldCheck,
    accent: 'border-amber-300/15 bg-amber-400/[0.06]',
    iconColor: 'text-amber-300',
  },
  {
    label: 'Alarms',
    detail: 'Intrusion and perimeter events',
    status: 'Separate channel',
    icon: Bell,
    accent: 'border-rose-300/15 bg-rose-400/[0.06]',
    iconColor: 'text-rose-300',
  },
  {
    label: 'Incident reports',
    detail: 'Spreadsheets, email and messages',
    status: 'Separate records',
    icon: FileText,
    accent: 'border-emerald-300/15 bg-emerald-400/[0.06]',
    iconColor: 'text-emerald-300',
  },
];

const FragmentedSecurityIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-amber-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of separate GPS, CCTV, access control, alarm and incident reporting applications that do not share a common operational view."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300">
            <Unplug className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-100">Fragmented security environment</span>
        </div>
        <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-amber-200">
          Conceptual view
        </span>
      </div>

      <div className="mb-3 rounded-xl border border-dashed border-amber-300/25 bg-amber-400/[0.04] px-3 py-2.5">
        <div className="flex items-start gap-2.5">
          <Monitor className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-100">No shared operating picture</p>
            <p className="mt-0.5 text-[9px] leading-relaxed text-slate-400">
              Each system has its own login, view and record. Operators must assemble the situation manually.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {disconnectedSystems.map((system) => {
          const SystemIcon = system.icon;
          return (
            <div
              key={system.label}
              className={`relative overflow-hidden rounded-xl border border-dashed p-3 ${system.accent}`}
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/20">
                  <SystemIcon className={`h-4 w-4 ${system.iconColor}`} />
                </span>
                <span className="rounded-full border border-white/10 bg-black/20 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  {system.status}
                </span>
              </div>
              <p className="text-[11px] font-bold text-slate-100">{system.label}</p>
              <p className="mt-0.5 text-[9px] leading-relaxed text-slate-400">{system.detail}</p>
              <div className="mt-2 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-amber-300/80">
                <Unplug className="h-3 w-3" /> Isolated view
              </div>
            </div>
          );
        })}

        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Users className="h-4 w-4 text-slate-300" />
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300">Operations team</p>
            </div>
            <p className="text-[9px] leading-relaxed text-slate-400">
              Managers and control room staff switch between applications to understand a single event.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-rose-300/80">
            <AlertTriangle className="h-3 w-3" /> Manual coordination
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {['Separate data', 'Separate alerts', 'Separate reports', 'Separate response'].map((label) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-400"
          >
            <Unplug className="h-3 w-3 text-amber-300/70" /> {label}
          </span>
        ))}
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual illustration of disconnected security applications. Not a screenshot of a live environment.
    </figcaption>
  </figure>
);

export default FragmentedSecurityIllustration;
