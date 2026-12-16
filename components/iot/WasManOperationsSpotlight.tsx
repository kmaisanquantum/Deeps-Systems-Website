import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LockKeyhole, Plane, Radar, ShieldCheck, Ship, Truck } from 'lucide-react';
import WasManMark from './WasManMark';

const domains = [
  { label: 'Land', detail: 'Vehicles & patrols', icon: Truck, color: 'text-emerald-300' },
  { label: 'Marine', detail: 'Vessels & coast', icon: Ship, color: 'text-sky-300' },
  { label: 'Aerial', detail: 'Drones & missions', icon: Plane, color: 'text-amber-300' },
];

const WasManOperationsSpotlight: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => (
  <section
    id="wasman-operations"
    className={embedded ? 'scroll-mt-28' : 'scroll-mt-28 bg-white px-5 py-16 dark:bg-[#0a0a0a] md:px-6 md:py-24'}
  >
    <div className={embedded ? '' : 'mx-auto max-w-7xl'}>
      <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-[#050b12] shadow-2xl shadow-slate-950/20">
        <div
          className="relative px-6 py-8 md:px-10 md:py-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.05) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2.5">
                  <WasManMark className="h-9 w-8" />
                  <span className="font-montserrat text-lg font-extrabold text-white">
                    Was<span className="text-sky-400">Man</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Working prototype
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Part 1 · Topic 03
                </span>
              </div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-sky-300">Topic 03 · Unified security operations dashboard</p>
              <h2 className="font-montserrat text-3xl font-extrabold leading-tight text-white md:text-4xl">
                Land, marine and aerial operations in one command view.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
                Explore a working prototype of the WasMan operations centre: a unified map, asset registers, incident
                monitoring and simulated operational status across all three domains.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/wasman/operations"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-extrabold text-[#03110c] transition hover:bg-emerald-400"
                >
                  Open operations dashboard <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  <LockKeyhole className="h-3.5 w-3.5" /> Protected prototype access
                </span>
              </div>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300/80">
                Simulated data only · No live GPS, AIS, CCTV or drone feeds connected
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#07131f]/95 p-4 shadow-xl shadow-black/30">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">Unified operational picture</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-200">Papua New Guinea</p>
                </div>
                <Radar className="h-5 w-5 text-sky-300" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {domains.map((domain) => {
                  const Icon = domain.icon;
                  return (
                    <div key={domain.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <Icon className={`h-4 w-4 ${domain.color}`} />
                      <p className="mt-2 text-[11px] font-bold text-slate-200">{domain.label}</p>
                      <p className="text-[9px] text-slate-500">{domain.detail}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> Central monitoring
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-emerald-300">
                    Simulated
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
                </div>
                <div className="mt-2 flex items-center justify-between text-[9px] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Land</span>
                  <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> Marine</span>
                  <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Aerial</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WasManOperationsSpotlight;
