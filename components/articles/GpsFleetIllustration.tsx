import React from 'react';
import {
  Activity,
  AlertTriangle,
  Clock,
  Fuel,
  MapPin,
  Navigation,
  Route,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const vehicles: {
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
    label: 'Patrol 04',
    detail: 'Site 02 · Moving',
    status: 'Moving',
    icon: Truck,
    color: 'text-emerald-300',
    background: 'bg-emerald-400/20',
    left: '22%',
    top: '36%',
  },
  {
    label: 'Vehicle 12',
    detail: 'Depot · Idle',
    status: 'Idle',
    icon: Truck,
    color: 'text-sky-300',
    background: 'bg-sky-400/20',
    left: '67%',
    top: '62%',
  },
  {
    label: 'Escort 02',
    detail: 'Client site · Parked',
    status: 'Parked',
    icon: ShieldCheck,
    color: 'text-amber-300',
    background: 'bg-amber-400/20',
    left: '46%',
    top: '22%',
  },
];

const tripHistory = [
  { time: '08:12', label: 'Depot departure' },
  { time: '09:40', label: 'Client site A' },
  { time: '11:05', label: 'Client site B' },
];

const GpsFleetIllustration: React.FC = () => (
  <figure className="w-full">
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-emerald-400/20 bg-[#071a33] p-3 shadow-2xl shadow-blue-950/30 sm:p-4"
      role="img"
      aria-label="Conceptual illustration of a GPS fleet tracking view showing live vehicle locations, assigned sites, trip history and a movement alert."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
            <Navigation className="h-3.5 w-3.5" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-100">GPS fleet visibility</span>
        </div>
        <span className="rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-200">
          Conceptual view
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a2444] p-3 sm:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Fleet map</span>
            <span className="text-[9px] font-semibold text-slate-500">Live · Assigned · Moving</span>
          </div>
          <div className="relative h-52 overflow-hidden rounded-lg border border-emerald-300/10 bg-[#081d38] sm:h-60">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(52,211,153,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.22) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M20 190 C70 160 95 170 130 140 C165 110 205 135 245 105 C285 75 330 90 380 55"
                fill="none"
                stroke="rgba(52,211,153,0.45)"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
              <path
                d="M20 190 C70 160 95 170 130 140 C165 110 205 135 245 105 C285 75 330 90 380 55"
                fill="none"
                stroke="rgba(125,211,252,0.18)"
                strokeWidth="8"
              />
            </svg>

            {vehicles.map((vehicle) => {
              const VehicleIcon = vehicle.icon;
              return (
                <div
                  key={vehicle.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: vehicle.left, top: vehicle.top }}
                >
                  <span className={`absolute -inset-2 rounded-full ${vehicle.background}`} />
                  <VehicleIcon className={`relative h-4 w-4 ${vehicle.color}`} />
                  <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/50 px-1.5 py-0.5 text-[8px] font-semibold text-slate-100">
                    {vehicle.label}
                  </span>
                </div>
              );
            })}

            <div className="absolute bottom-2 left-2 flex flex-wrap gap-2 text-[8px] font-semibold text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Moving
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> Idle
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Parked
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Fleet status</span>
              <Activity className="h-3.5 w-3.5 text-emerald-300" />
            </div>
            <ul className="space-y-2">
              {vehicles.map((vehicle) => {
                const VehicleIcon = vehicle.icon;
                return (
                  <li key={vehicle.label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5">
                    <VehicleIcon className={`h-3.5 w-3.5 shrink-0 ${vehicle.color}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-bold text-slate-100">{vehicle.label}</p>
                      <p className="truncate text-[9px] text-slate-400">{vehicle.detail}</p>
                    </div>
                    <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500">{vehicle.status}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Trip history</span>
              <Route className="h-3.5 w-3.5 text-sky-300" />
            </div>
            <ul className="space-y-2">
              {tripHistory.map((stop) => (
                <li key={stop.time} className="flex items-center gap-2">
                  <span className="w-8 text-[8px] font-bold text-slate-500">{stop.time}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <span className="text-[9px] font-semibold text-slate-300">{stop.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="flex items-start gap-2 rounded-xl border border-amber-300/15 bg-amber-400/[0.06] p-2.5">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <div>
            <p className="text-[10px] font-bold text-amber-100">Movement alert</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Vehicle 12 moved outside its assigned area after hours.</p>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
          <Fuel className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
          <div>
            <p className="text-[10px] font-bold text-slate-100">Utilisation review</p>
            <p className="text-[9px] leading-relaxed text-slate-400">Compare trips, idle time and assigned routes.</p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          { label: 'Live location', icon: MapPin },
          { label: 'Trip history', icon: Clock },
          { label: 'Movement alerts', icon: AlertTriangle },
          { label: 'Fleet utilisation', icon: Activity },
        ].map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-semibold text-slate-300"
          >
            <Icon className="h-3 w-3 text-emerald-300" /> {label}
          </span>
        ))}
      </div>
    </div>
    <figcaption className="mt-2 text-center text-[10px] font-medium text-gray-500 dark:text-slate-500">
      Conceptual illustration of a GPS fleet tracking view. Not a screenshot of a live WasMan deployment.
    </figcaption>
  </figure>
);

export default GpsFleetIllustration;
