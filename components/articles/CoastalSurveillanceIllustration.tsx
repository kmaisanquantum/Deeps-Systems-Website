import React from 'react';
import {
  Activity,
  AlertTriangle,
  Camera,
  Eye,
  MapPin,
  Navigation,
  Radar,
  Radio,
  Ship,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const coverage: {
  label: string;
  detail: string;
  status: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    label: 'North coast',
    detail: 'Designated coastal location',
    status: 'Covered',
    icon: MapPin,
    color: 'text-emerald-300',
  },
  {
    label: 'Remote bay',
    detail: 'Limited regular visibility',
    status: 'Partial',
    icon: Eye,
    color: 'text-amber-300',
  },
  {
    label: 'Island route',
    detail: 'Patrol and available reports',
    status: 'Patrol',
    icon: Ship,
    color: 'text-cyan-300',
  },
];

const recentActivity = [
  { time: '07:20', label: 'Vessel approach reported' },
  { time: '09:05', label: 'Camera activity review' },
  { time: '10:40', label: 'Patrol update received' },
];

const CoastalSurveillanceIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of a coastal surveillance view showing designated coastal locations, coverage status, available camera and radar sources, and recent activity."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
            <Radar className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">Coastal surveillance</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Coastal coverage</span>
            <span className="text-[9px] font-semibold text-slate-500">Locations · Sources · Activity</span>
          </div>
          <div className="relative h-52 overflow-hidden rounded-lg border border-cyan-300/10 bg-[#081d38] sm:h-60">
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(34,211,238,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.22) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 182 C48 160 76 168 110 142 C145 115 182 132 215 105 C252 75 300 92 340 66 C365 50 382 54 400 42 L400 240 L0 240 Z"
                fill="rgba(14,116,144,0.20)"
              />
              <path
                d="M0 182 C48 160 76 168 110 142 C145 115 182 132 215 105 C252 75 300 92 340 66 C365 50 382 54 400 42"
                fill="none"
                stroke="rgba(103,232,249,0.42)"
                strokeWidth="2"
              />
              <circle cx="78" cy="158" r="42" fill="none" stroke="rgba(52,211,153,0.30)" strokeWidth="1.5" strokeDasharray="4 5" />
              <circle cx="78" cy="158" r="68" fill="none" stroke="rgba(52,211,153,0.18)" strokeWidth="1.5" strokeDasharray="4 5" />
              <circle cx="285" cy="92" r="46" fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth="1.5" strokeDasharray="4 5" />
            </svg>

            <div className="absolute left-[18%] top-[64%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-emerald-400/20" />
              <MapPin className="relative h-4 w-4 text-emerald-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Coastal post 01
              </span>
            </div>
            <div className="absolute left-[54%] top-[48%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-amber-400/20" />
              <Camera className="relative h-4 w-4 text-amber-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Camera 02
              </span>
            </div>
            <div className="absolute left-[76%] top-[40%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-cyan-400/20" />
              <Ship className="relative h-4 w-4 text-cyan-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Patrol 03
              </span>
            </div>

            <div className="absolute bottom-2 left-2 flex flex-wrap gap-2 text-[8px] font-semibold text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Covered
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Partial
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Patrol
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Coverage status</span>
              <Activity className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {coverage.map((area) => {
                const AreaIcon = area.icon;
                return (
                  <li key={area.label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <AreaIcon className={`h-3.5 w-3.5 shrink-0 ${area.color}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold text-slate-100">{area.label}</p>
                      <p className="truncate text-[9px] text-slate-400">{area.detail}</p>
                    </div>
                    <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">{area.status}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Recent activity</span>
              <Radio className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {recentActivity.map((item) => (
                <li key={item.time} className="flex items-center gap-2">
                  <span className="w-8 text-[8px] font-bold text-slate-500">{item.time}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <span className="text-[9px] font-semibold text-slate-300">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-2.5">
          <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <div>
            <p className="text-[10px] font-bold text-cyan-100">Available sources</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Cameras, radar, vessel tracking and patrol reports, where available.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Coverage note</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Remote areas may have limited infrastructure, connectivity or regular patrols.</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'Coastal locations', icon: MapPin },
          { label: 'Remote areas', icon: Eye },
          { label: 'Shared view', icon: Waves },
          { label: 'Response coordination', icon: Navigation },
        ].map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
          >
            <Icon className="h-3 w-3 text-cyan-300" /> {label}
          </span>
        ))}
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual illustration of a coastal surveillance view. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default CoastalSurveillanceIllustration;
