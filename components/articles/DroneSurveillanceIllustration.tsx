import React from 'react';
import {
  Activity,
  AlertTriangle,
  Battery,
  Camera,
  CheckCircle2,
  Clock,
  Crosshair,
  Eye,
  MapPin,
  Navigation,
  Plane,
  Radio,
  Route,
  Satellite,
  ShieldCheck,
  Users,
  Wifi,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const missionItems: {
  label: string;
  detail: string;
  status: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    label: 'Drone 01',
    detail: 'Perimeter inspection · Sector A',
    status: 'Active',
    icon: Plane,
    color: 'text-emerald-300',
  },
  {
    label: 'Ground team 02',
    detail: 'Response team · Access road',
    status: 'Linked',
    icon: Users,
    color: 'text-cyan-300',
  },
  {
    label: 'Camera 07',
    detail: 'Gate overview · Fixed camera',
    status: 'Online',
    icon: Camera,
    color: 'text-emerald-300',
  },
];

const flightRecord = [
  { time: '07:10', label: 'Mission started · Pad 01' },
  { time: '07:24', label: 'Perimeter route · Sector A' },
  { time: '07:41', label: 'Aerial observation point' },
];

const integrationPoints: { label: string; icon: LucideIcon }[] = [
  { label: 'Aerial view', icon: Plane },
  { label: 'Live video', icon: Camera },
  { label: 'Mapping', icon: Route },
  { label: 'Flight records', icon: Clock },
  { label: 'GIS context', icon: MapPin },
  { label: 'Ground teams', icon: Users },
];

const DroneSurveillanceIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of an aerial surveillance view showing a drone mission, ground team location, camera feed status, flight record and integration points."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
            <Plane className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">Aerial monitoring</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Aerial overview</span>
            <span className="text-[9px] font-semibold text-slate-500">Mission · Route · Ground team</span>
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
                d="M0 178 C48 154 82 166 120 140 C160 112 198 128 238 102 C282 72 330 88 400 54 L400 240 L0 240 Z"
                fill="rgba(14,116,144,0.20)"
              />
              <path
                d="M0 178 C48 154 82 166 120 140 C160 112 198 128 238 102 C282 72 330 88 400 54"
                fill="none"
                stroke="rgba(103,232,249,0.42)"
                strokeWidth="2"
              />
              <path
                d="M34 190 C80 160 112 170 150 138 C190 104 232 120 270 92 C310 62 356 78 390 50"
                fill="none"
                stroke="rgba(52,211,153,0.45)"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
              <circle cx="252" cy="100" r="46" fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth="1.5" strokeDasharray="4 5" />
            </svg>

            <div className="absolute left-[63%] top-[42%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-cyan-400/20" />
              <Plane className="relative h-4 w-4 text-cyan-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Drone 01 · Active
              </span>
            </div>
            <div className="absolute left-[30%] top-[66%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-emerald-400/20" />
              <Users className="relative h-4 w-4 text-emerald-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Ground team 02
              </span>
            </div>
            <div className="absolute left-[84%] top-[62%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-amber-400/20" />
              <Camera className="relative h-4 w-4 text-amber-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Camera 07
              </span>
            </div>

            <div className="absolute bottom-2 left-2 flex flex-wrap gap-2 text-[8px] font-semibold text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Aerial
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Ground
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Fixed camera
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Mission status</span>
              <Activity className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {missionItems.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <ItemIcon className={`h-3.5 w-3.5 shrink-0 ${item.color}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold text-slate-100">{item.label}</p>
                      <p className="truncate text-[9px] text-slate-400">{item.detail}</p>
                    </div>
                    <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">{item.status}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Flight record</span>
              <Clock className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {flightRecord.map((entry) => (
                <li key={entry.time} className="flex items-center gap-2">
                  <span className="w-8 text-[8px] font-bold text-slate-500">{entry.time}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <span className="text-[9px] font-semibold text-slate-300">{entry.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <div className="mb-1 flex items-center gap-1.5">
            <Battery className="h-3.5 w-3.5 text-cyan-300" />
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-500">Battery</p>
          </div>
          <p className="text-[10px] font-bold text-slate-200">Mission dependent</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <div className="mb-1 flex items-center gap-1.5">
            <Wifi className="h-3.5 w-3.5 text-cyan-300" />
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-500">Link</p>
          </div>
          <p className="text-[10px] font-bold text-slate-200">Where available</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <div className="mb-1 flex items-center gap-1.5">
            <Crosshair className="h-3.5 w-3.5 text-cyan-300" />
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-500">Position</p>
          </div>
          <p className="text-[10px] font-bold text-slate-200">Aerial location</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
          <div className="mb-1 flex items-center gap-1.5">
            <Satellite className="h-3.5 w-3.5 text-cyan-300" />
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-500">Payload</p>
          </div>
          <p className="text-[10px] font-bold text-slate-200">Camera dependent</p>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-2.5">
          <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <div>
            <p className="text-[10px] font-bold text-cyan-100">Aerial context</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Aerial views can complement fixed cameras, patrols and ground teams where missions are approved.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Compatibility note</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Drone integration depends on manufacturer APIs, SDKs, protocols and approvals.</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {integrationPoints.map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
          >
            <Icon className="h-3 w-3 text-cyan-300" /> {label}
          </span>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'Authorised operations', icon: ShieldCheck },
          { label: 'Mission records', icon: Radio },
          { label: 'Aerial observation', icon: Navigation },
          { label: 'Recorded footage', icon: CheckCircle2 },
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
      Conceptual illustration of an aerial surveillance view. Not a screenshot of a live WasMan deployment or a specific drone platform.
    </figcaption>
  </figure>
);

export default DroneSurveillanceIllustration;
