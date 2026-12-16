import React from 'react';
import { AlertTriangle, LayoutDashboard, Map, Plane, Ship, Truck } from 'lucide-react';
import type { WasManTab } from './wasmanOpsTypes';

interface WasManOpsNavProps {
  activeTab: WasManTab;
  onChange: (tab: WasManTab) => void;
  counts: {
    assets: number;
    land: number;
    marine: number;
    aerial: number;
    incidents: number;
  };
}

const tabs: Array<{ id: WasManTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'map', label: 'Unified map', icon: Map },
  { id: 'land', label: 'Land operations', icon: Truck },
  { id: 'marine', label: 'Marine operations', icon: Ship },
  { id: 'aerial', label: 'Aerial operations', icon: Plane },
  { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
];

const WasManOpsNav: React.FC<WasManOpsNavProps> = ({ activeTab, onChange, counts }) => {
  const badgeFor = (tab: WasManTab) => {
    if (tab === 'overview') return counts.assets;
    if (tab === 'map') return counts.assets;
    if (tab === 'land') return counts.land;
    if (tab === 'marine') return counts.marine;
    if (tab === 'aerial') return counts.aerial;
    return counts.incidents;
  };

  return (
    <nav aria-label="WasMan operations modules" className="lg:w-[218px] lg:shrink-0">
      <div className="flex gap-1.5 overflow-x-auto pb-1 lg:sticky lg:top-[76px] lg:flex-col lg:overflow-visible lg:pb-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 lg:w-full ${
                active
                  ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-200'
                  : 'border-white/5 bg-transparent text-slate-400 hover:border-white/10 hover:bg-white/[0.03] hover:text-slate-200'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-emerald-300' : 'text-slate-500'}`} />
              <span className="whitespace-nowrap">{tab.label}</span>
              <span className={`ml-auto hidden rounded-full px-1.5 py-0.5 font-mono text-[9px] tabular-nums lg:inline ${active ? 'bg-emerald-400/15 text-emerald-200' : 'bg-white/5 text-slate-500'}`}>
                {badgeFor(tab.id)}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 hidden rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 lg:block">
        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">Prototype scope</p>
        <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
          Article 1.3 demonstrates land, marine and aerial operations in one environment.
        </p>
        <p className="mt-3 border-t border-white/10 pt-3 text-[9px] font-semibold uppercase tracking-wider text-amber-300/80">
          Simulated data only
        </p>
      </div>
    </nav>
  );
};

export default WasManOpsNav;
