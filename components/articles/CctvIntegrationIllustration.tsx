import React from 'react';
import {
  Activity,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Eye,
  HardDrive,
  MapPin,
  Radio,
  Server,
  ShieldCheck,
  Video,
  Wifi,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const cameras: {
  label: string;
  detail: string;
  status: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    label: 'Gate camera 01',
    detail: 'Main entrance · Port Moresby',
    status: 'Online',
    icon: Camera,
    color: 'text-emerald-300',
  },
  {
    label: 'Yard camera 02',
    detail: 'Compound overview',
    status: 'Online',
    icon: Video,
    color: 'text-emerald-300',
  },
  {
    label: 'Wharf camera 03',
    detail: 'Remote site · Low bandwidth',
    status: 'Degraded',
    icon: Wifi,
    color: 'text-amber-300',
  },
];

const vmsModules = [
  { label: 'Live view', value: 'Cameras' },
  { label: 'Recordings', value: 'Playback' },
  { label: 'Events', value: 'Alarms' },
  { label: 'Health', value: 'Status' },
];

const recentEvents = [
  { time: '07:12', label: 'Camera 03 connection unstable' },
  { time: '08:40', label: 'Motion event at Gate 01' },
  { time: '10:05', label: 'Operator reviewed recording' },
];

const CctvIntegrationIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of a centralised CCTV and IP camera monitoring view showing camera status, live video tiles, video management modules and recent events."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
            <Camera className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">Camera monitoring</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Live camera tiles</span>
            <span className="text-[9px] font-semibold text-slate-500">ONVIF · RTSP · VMS</span>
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
                d="M0 176 C55 152 90 164 130 138 C170 112 210 126 250 100 C292 72 338 88 400 58 L400 240 L0 240 Z"
                fill="rgba(14,116,144,0.20)"
              />
              <path
                d="M0 176 C55 152 90 164 130 138 C170 112 210 126 250 100 C292 72 338 88 400 58"
                fill="none"
                stroke="rgba(103,232,249,0.42)"
                strokeWidth="2"
              />
              <circle cx="104" cy="128" r="44" fill="none" stroke="rgba(52,211,153,0.30)" strokeWidth="1.5" strokeDasharray="4 5" />
              <circle cx="282" cy="96" r="48" fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth="1.5" strokeDasharray="4 5" />
            </svg>

            <div className="absolute left-[26%] top-[54%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-emerald-400/20" />
              <Camera className="relative h-4 w-4 text-emerald-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Gate 01 · Live
              </span>
            </div>
            <div className="absolute left-[56%] top-[40%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-emerald-400/20" />
              <Camera className="relative h-4 w-4 text-emerald-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Yard 02 · Live
              </span>
            </div>
            <div className="absolute left-[78%] top-[62%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-amber-400/20" />
              <Camera className="relative h-4 w-4 text-amber-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Wharf 03 · Degraded
              </span>
            </div>

            <div className="absolute bottom-2 left-2 flex flex-wrap gap-2 text-[8px] font-semibold text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Degraded
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" /> Offline
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Camera health</span>
              <Activity className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {cameras.map((camera) => {
                const CameraIcon = camera.icon;
                return (
                  <li key={camera.label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <CameraIcon className={`h-3.5 w-3.5 shrink-0 ${camera.color}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold text-slate-100">{camera.label}</p>
                      <p className="truncate text-[9px] text-slate-400">{camera.detail}</p>
                    </div>
                    <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">{camera.status}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Recent events</span>
              <Radio className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {recentEvents.map((event) => (
                <li key={event.time} className="flex items-center gap-2">
                  <span className="w-8 text-[8px] font-bold text-slate-500">{event.time}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <span className="text-[9px] font-semibold text-slate-300">{event.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {vmsModules.map((module) => (
          <div key={module.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-500">{module.value}</p>
            <p className="text-[10px] font-bold text-slate-200">{module.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-2.5">
          <Server className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <div>
            <p className="text-[10px] font-bold text-cyan-100">Existing infrastructure</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Supported cameras can be connected where protocols, access and network conditions allow.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Compatibility note</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Not every camera or recorder supports open integration. Scope is confirmed during design.</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'Camera status', icon: CheckCircle2 },
          { label: 'Live view', icon: Eye },
          { label: 'Recordings', icon: HardDrive },
          { label: 'Access control', icon: ShieldCheck },
          { label: 'Remote sites', icon: MapPin },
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
      Conceptual illustration of a centralised camera monitoring view. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default CctvIntegrationIllustration;
