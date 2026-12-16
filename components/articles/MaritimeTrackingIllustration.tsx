import React from 'react';
import {
  Activity,
  AlertTriangle,
  Anchor,
  Clock,
  MapPin,
  Navigation,
  Radio,
  Route,
  Ship,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const vessels: {
  label: string;
  detail: string;
  status: string;
  icon: LucideIcon;
  color: string;
  background: string;
  left: string;
  top: string;
}[] = [
  {
    label: 'MV Coastal 01',
    detail: 'Port Moresby · Under way',
    status: 'Under way',
    icon: Ship,
    color: 'text-cyan-300',
    background: 'bg-cyan-400/20',
    left: '24%',
    top: '58%',
  },
  {
    label: 'FV Reef 02',
    detail: 'Coastal route · Fishing',
    status: 'Fishing',
    icon: Ship,
    color: 'text-emerald-300',
    background: 'bg-emerald-400/20',
    left: '58%',
    top: '34%',
  },
  {
    label: 'Barge 03',
    detail: 'Harbour · At anchor',
    status: 'At anchor',
    icon: Anchor,
    color: 'text-amber-300',
    background: 'bg-amber-400/20',
    left: '77%',
    top: '68%',
  },
];

const movementHistory = [
  { time: '06:40', label: 'Port departure' },
  { time: '08:15', label: 'Coastal route' },
  { time: '10:05', label: 'Harbour approach' },
];

const MaritimeTrackingIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of a maritime tracking view showing vessel locations, coastal routes, movement history and AIS or tracking information."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
            <Navigation className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">Maritime visibility</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Maritime map</span>
            <span className="text-[9px] font-semibold text-slate-500">Coastal · Harbour · Route</span>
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
                d="M0 150 C55 130 80 145 120 118 C160 92 195 110 235 82 C280 50 330 72 400 38 L400 240 L0 240 Z"
                fill="rgba(14,116,144,0.20)"
              />
              <path
                d="M0 150 C55 130 80 145 120 118 C160 92 195 110 235 82 C280 50 330 72 400 38"
                fill="none"
                stroke="rgba(103,232,249,0.42)"
                strokeWidth="2"
              />
              <path
                d="M22 200 C70 175 110 185 145 155 C185 120 235 140 270 110 C310 76 355 92 390 62"
                fill="none"
                stroke="rgba(52,211,153,0.45)"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
            </svg>

            {vessels.map((vessel) => {
              const VesselIcon = vessel.icon;
              return (
                <div
                  key={vessel.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: vessel.left, top: vessel.top }}
                >
                  <span className={`absolute -inset-2 rounded-full ${vessel.background}`} />
                  <VesselIcon className={`relative h-4 w-4 ${vessel.color}`} />
                  <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                    {vessel.label}
                  </span>
                </div>
              );
            })}

            <div className="absolute bottom-2 left-2 flex flex-wrap gap-2 text-[8px] font-semibold text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Under way
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Fishing
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> At anchor
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Vessel status</span>
              <Activity className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {vessels.map((vessel) => {
                const VesselIcon = vessel.icon;
                return (
                  <li key={vessel.label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <VesselIcon className={`h-3.5 w-3.5 shrink-0 ${vessel.color}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold text-slate-100">{vessel.label}</p>
                      <p className="truncate text-[9px] text-slate-400">{vessel.detail}</p>
                    </div>
                    <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">{vessel.status}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Movement history</span>
              <Route className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {movementHistory.map((stop) => (
                <li key={stop.time} className="flex items-center gap-2">
                  <span className="w-8 text-[8px] font-bold text-slate-500">{stop.time}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <span className="text-[9px] font-semibold text-slate-300">{stop.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-2.5">
          <Radio className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <div>
            <p className="text-[10px] font-bold text-cyan-100">AIS / tracking input</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Available vessel identity and movement information, where equipped and covered.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Coverage note</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Not every vessel transmits AIS. Tracking coverage varies by equipment and area.</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'Vessel location', icon: MapPin },
          { label: 'Movement history', icon: Clock },
          { label: 'AIS / tracking', icon: Radio },
          { label: 'Centralised view', icon: Waves },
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
      Conceptual illustration of a maritime tracking view. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default MaritimeTrackingIllustration;
