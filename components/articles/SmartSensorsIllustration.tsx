import React from 'react';
import {
  Activity,
  AlertTriangle,
  Bell,
  Camera,
  CheckCircle2,
  DoorOpen,
  Fingerprint,
  Flame,
  Lock,
  MapPin,
  Radio,
  ShieldAlert,
  Thermometer,
  UserCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const sensors: {
  label: string;
  detail: string;
  status: string;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    label: 'Perimeter sensor 01',
    detail: 'Fence line · East boundary',
    status: 'Normal',
    icon: ShieldAlert,
    color: 'text-emerald-300',
  },
  {
    label: 'Door contact 04',
    detail: 'Store room · Main block',
    status: 'Closed',
    icon: DoorOpen,
    color: 'text-cyan-300',
  },
  {
    label: 'Smoke detector 07',
    detail: 'Warehouse · Zone B',
    status: 'Normal',
    icon: Flame,
    color: 'text-emerald-300',
  },
];

const accessEvents = [
  { time: '06:58', label: 'Staff access · Gate 01' },
  { time: '08:12', label: 'Visitor pass · Reception' },
  { time: '09:35', label: 'After-hours door event' },
];

const monitoringLayers: { label: string; detail: string; icon: LucideIcon }[] = [
  { label: 'Detect', detail: 'Sensors and alarms', icon: Radio },
  { label: 'Verify', detail: 'CCTV and video', icon: Camera },
  { label: 'Respond', detail: 'Escalation and records', icon: Bell },
];

const SmartSensorsIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of an integrated sensor, alarm and access control view showing sensor status, access events, environmental monitoring and alarm escalation layers."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
            <ShieldAlert className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-100">Sensor &amp; alarm monitoring</span>
        </div>
        <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Site monitoring overview</span>
            <span className="text-[9px] font-semibold text-slate-500">Sensors · Access · Environment</span>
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
              <rect x="46" y="58" width="132" height="86" rx="8" fill="rgba(14,116,144,0.18)" stroke="rgba(103,232,249,0.30)" strokeWidth="1.5" />
              <rect x="222" y="92" width="118" height="76" rx="8" fill="rgba(14,116,144,0.14)" stroke="rgba(103,232,249,0.24)" strokeWidth="1.5" />
              <path d="M0 200 C60 186 96 194 138 176 C184 156 226 170 272 150 C320 128 360 138 400 120 L400 240 L0 240 Z" fill="rgba(14,116,144,0.16)" />
            </svg>

            <div className="absolute left-[18%] top-[36%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-emerald-400/20" />
              <DoorOpen className="relative h-4 w-4 text-emerald-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Door 04 · Closed
              </span>
            </div>
            <div className="absolute left-[47%] top-[62%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-cyan-400/20" />
              <Fingerprint className="relative h-4 w-4 text-cyan-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Access reader
              </span>
            </div>
            <div className="absolute left-[72%] top-[42%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-2 rounded-full bg-amber-400/20" />
              <ShieldAlert className="relative h-4 w-4 text-amber-300" />
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                Perimeter 01
              </span>
            </div>

            <div className="absolute bottom-2 left-2 flex flex-wrap gap-2 text-[8px] font-semibold text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Normal
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Attention
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Access
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Device status</span>
              <Activity className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {sensors.map((sensor) => {
                const SensorIcon = sensor.icon;
                return (
                  <li key={sensor.label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <SensorIcon className={`h-3.5 w-3.5 shrink-0 ${sensor.color}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold text-slate-100">{sensor.label}</p>
                      <p className="truncate text-[9px] text-slate-400">{sensor.detail}</p>
                    </div>
                    <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">{sensor.status}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Access events</span>
              <Lock className="h-3.5 w-3.5 text-cyan-300" />
            </div>
            <ul className="space-y-2">
              {accessEvents.map((event) => (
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

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {monitoringLayers.map((layer) => {
          const LayerIcon = layer.icon;
          return (
            <div key={layer.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2">
              <div className="mb-1 flex items-center gap-1.5">
                <LayerIcon className="h-3.5 w-3.5 text-cyan-300" />
                <p className="text-[10px] font-bold text-slate-200">{layer.label}</p>
              </div>
              <p className="text-[9px] text-slate-400">{layer.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-cyan-300/15 bg-cyan-400/[0.06] p-2.5">
          <Thermometer className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <div>
            <p className="text-[10px] font-bold text-cyan-100">Environmental monitoring</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Smoke, temperature and other sensors can add context where devices are installed.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Escalation note</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Alarm routing and response depend on site procedures, connectivity and agreed service levels.</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'Intrusion sensors', icon: ShieldAlert },
          { label: 'Access control', icon: Fingerprint },
          { label: 'Environmental', icon: Thermometer },
          { label: 'Alarm escalation', icon: Bell },
          { label: 'Operator response', icon: UserCheck },
          { label: 'Site locations', icon: MapPin },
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
      Conceptual illustration of an integrated sensor, alarm and access control view. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default SmartSensorsIllustration;
