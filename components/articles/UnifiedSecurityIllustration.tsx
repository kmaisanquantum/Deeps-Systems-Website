import React from 'react';
import {
  Activity,
  AlertTriangle,
  Bell,
  Camera,
  MapPin,
  Radio,
  ShieldCheck,
  Ship,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const connectedSystems: { label: string; icon: LucideIcon; color: string }[] = [
  { label: 'GPS fleet', icon: MapPin, color: 'text-sky-300' },
  { label: 'CCTV', icon: Camera, color: 'text-violet-300' },
  { label: 'Maritime', icon: Ship, color: 'text-cyan-300' },
  { label: 'Sensors', icon: Radio, color: 'text-emerald-300' },
  { label: 'Access', icon: ShieldCheck, color: 'text-amber-300' },
  { label: 'Alerts', icon: Bell, color: 'text-rose-300' },
];

const alerts: { label: string; detail: string; icon: LucideIcon; color: string; time: string }[] = [
  { label: 'Gate forced', detail: 'Access control · Gate 02', icon: AlertTriangle, color: 'text-amber-300', time: 'Now' },
  { label: 'Geofence entry', detail: 'Fleet · Patrol 04', icon: MapPin, color: 'text-sky-300', time: '2m' },
  { label: 'Sensor alert', detail: 'Perimeter · Zone B', icon: Radio, color: 'text-emerald-300', time: '6m' },
];

const UnifiedSecurityIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-sky-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of a unified security operations dashboard connecting CCTV, GPS fleet tracking, maritime monitoring, sensors, access control and incident alerts."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-100">Unified security operations</span>
        </div>
        <span className="rounded-full border border-sky-300/30 bg-sky-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-sky-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Operational map</span>
            <span className="text-[9px] font-semibold text-slate-500">Land · Sea</span>
          </div>
          <div className="relative h-48 overflow-hidden rounded-lg border border-sky-300/10 bg-[#081d38] sm:h-56">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(56,189,248,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.22) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 170 C70 140 90 120 150 130 C210 140 250 110 310 120 C350 127 380 110 400 100 L400 240 L0 240 Z"
                fill="rgba(14,116,144,0.28)"
              />
              <path
                d="M0 170 C70 140 90 120 150 130 C210 140 250 110 310 120 C350 127 380 110 400 100"
                fill="none"
                stroke="rgba(103,232,249,0.5)"
                strokeWidth="2"
              />
            </svg>

            <div className="absolute left-[18%] top-[30%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-sky-400/20" />
              <MapPin className="relative h-4 w-4 text-sky-300" />
              <span className="absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded bg-black/40 px-1 py-0.5 text-[8px] font-semibold text-sky-100">
                Patrol 04
              </span>
            </div>
            <div className="absolute left-[68%] top-[58%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-cyan-400/20" />
              <Ship className="relative h-4 w-4 text-cyan-300" />
              <span className="absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded bg-black/40 px-1 py-0.5 text-[8px] font-semibold text-cyan-100">
                Vessel
              </span>
            </div>
            <div className="absolute left-[44%] top-[22%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-amber-400/20" />
              <ShieldCheck className="relative h-4 w-4 text-amber-300" />
              <span className="absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded bg-black/40 px-1 py-0.5 text-[8px] font-semibold text-amber-100">
                Site 02
              </span>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-2 text-[9px] font-semibold text-slate-400">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> Vehicles
            </span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Vessels
            </span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Sites
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Camera feeds</span>
              <Camera className="h-3.5 w-3.5 text-violet-300" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Gate 02', 'Wharf 01'].map((label, index) => (
                <div
                  key={label}
                  className={`relative aspect-video overflow-hidden rounded-md border border-white/10 bg-gradient-to-br ${
                    index === 0 ? 'from-slate-700 to-slate-900' : 'from-cyan-900 to-slate-900'
                  }`}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }}
                  />
                  <Camera className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 text-white/70" />
                  <span className="absolute bottom-1 left-1 rounded bg-black/40 px-1.5 py-0.5 text-[8px] font-bold text-white/80">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Priority alerts</span>
              <Bell className="h-3.5 w-3.5 text-rose-300" />
            </div>
            <ul className="space-y-2">
              {alerts.map((alert) => {
                const AlertIcon = alert.icon;
                return (
                  <li key={alert.label} className="flex items-start gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <AlertIcon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${alert.color}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold text-slate-100">{alert.label}</p>
                      <p className="truncate text-[9px] text-slate-400">{alert.detail}</p>
                    </div>
                    <span className="text-[8px] font-semibold text-slate-500">{alert.time}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {connectedSystems.map(({ label, icon: SystemIcon, color }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
          >
            <SystemIcon className={`h-3 w-3 ${color}`} /> {label}
          </span>
        ))}
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual illustration of a unified security operations view. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default UnifiedSecurityIllustration;
