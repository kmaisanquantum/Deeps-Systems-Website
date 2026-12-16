import React from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  ClipboardList,
  Map,
  Plane,
  ShieldCheck,
  Ship,
  Truck,
} from 'lucide-react';
import UnifiedOperationsMap from './UnifiedOperationsMap';
import {
  DomainPill,
  OpsPanel,
  PriorityPill,
  StatCard,
  StatusPill,
  domainMeta,
  formatRelative,
  severityDot,
} from './wasmanOpsPrimitives';
import type { WasManAsset, WasManIncident, WasManOpsData, WasManTab } from './wasmanOpsTypes';

interface OperationsOverviewProps {
  data: WasManOpsData;
  onInspectAsset: (asset: WasManAsset) => void;
  onInspectIncident: (incident: WasManIncident) => void;
  onOpenTab: (tab: WasManTab) => void;
}

const OperationsOverview: React.FC<OperationsOverviewProps> = ({
  data,
  onInspectAsset,
  onInspectIncident,
  onOpenTab,
}) => {
  const { dashboard, assets, incidents, sites } = data;
  const { summary, overallStatus } = dashboard;
  const statusAccent =
    overallStatus.level === 'critical' ? 'rose' : overallStatus.level === 'degraded' ? 'amber' : 'emerald';
  const StatusIcon = overallStatus.level === 'operational' ? ShieldCheck : AlertTriangle;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Total assets"
          value={summary.totalAssets}
          hint="Land, marine and aerial"
          icon={Activity}
          accent="slate"
        />
        <StatCard
          label="Active land"
          value={summary.activeLand}
          hint={`${dashboard.domains.find((domain) => domain.domain === 'land')?.total || 0} registered vehicles`}
          icon={Truck}
          accent="emerald"
        />
        <StatCard
          label="Active marine"
          value={summary.activeMarine}
          hint={`${dashboard.domains.find((domain) => domain.domain === 'marine')?.total || 0} registered vessels`}
          icon={Ship}
          accent="sky"
        />
        <StatCard
          label="Active aerial"
          value={summary.activeAerial}
          hint={`${dashboard.domains.find((domain) => domain.domain === 'aerial')?.total || 0} registered drones`}
          icon={Plane}
          accent="amber"
        />
        <StatCard
          label="Active incidents"
          value={summary.activeIncidents}
          hint={`${summary.totalIncidents} total records`}
          icon={ClipboardList}
          accent={summary.activeIncidents > 0 ? 'rose' : 'slate'}
        />
        <StatCard
          label="Operational status"
          value={overallStatus.label}
          hint={overallStatus.message}
          icon={StatusIcon}
          accent={statusAccent}
        />
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
        <OpsPanel
          title="Unified operational picture"
          eyebrow="Live simulation · Papua New Guinea"
          action={
            <button
              type="button"
              onClick={() => onOpenTab('map')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 transition hover:border-sky-400/30 hover:text-sky-200"
            >
              <Map className="h-3.5 w-3.5" /> Open map
            </button>
          }
          bodyClassName="p-3 sm:p-4"
        >
          <UnifiedOperationsMap
            assets={assets}
            sites={sites}
            selectedAsset={null}
            onSelect={(asset) => {
              if (asset) onInspectAsset(asset);
            }}
            compact
          />
        </OpsPanel>

        <div className="space-y-4">
          <OpsPanel
            title="Operational status"
            eyebrow="All domains"
            action={
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${
                overallStatus.level === 'critical'
                  ? 'border-rose-400/30 bg-rose-500/10 text-rose-300'
                  : overallStatus.level === 'degraded'
                    ? 'border-amber-400/30 bg-amber-500/10 text-amber-300'
                    : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
              }`}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" /> {overallStatus.label}
              </span>
            }
          >
            <p className="mb-4 text-xs leading-relaxed text-slate-400">{overallStatus.message}</p>
            <div className="space-y-3">
              {dashboard.domains.map((domain) => {
                const meta = domainMeta[domain.domain];
                const Icon = meta.icon;
                const percentage = domain.total ? Math.round((domain.active / domain.total) * 100) : 0;
                return (
                  <div key={domain.domain}>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-200">
                        <Icon className={`h-3.5 w-3.5 ${meta.text}`} /> {domain.label}
                      </span>
                      <span className="font-mono text-[10px] font-bold tabular-nums text-slate-400">
                        {domain.active}/{domain.total} active
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${meta.bar} transition-all duration-700`} style={{ width: `${percentage}%` }} />
                    </div>
                    <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-600">
                      {domain.activeIncidents} active incident{domain.activeIncidents === 1 ? '' : 's'}
                    </p>
                  </div>
                );
              })}
            </div>
          </OpsPanel>

          <OpsPanel
            title="Recent alerts"
            eyebrow={`${summary.unacknowledgedAlerts} unacknowledged`}
            action={
              <button
                type="button"
                onClick={() => onOpenTab('incidents')}
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-sky-300 transition hover:text-sky-200"
              >
                Incidents <ArrowRight className="h-3 w-3" />
              </button>
            }
            bodyClassName="p-0"
          >
            <ul className="divide-y divide-white/5">
              {dashboard.recentAlerts.length === 0 && (
                <li className="px-4 py-5 text-xs text-slate-500">No recent alerts.</li>
              )}
              {dashboard.recentAlerts.slice(0, 5).map((alert) => (
                <li key={alert.alertCode} className="flex gap-3 px-4 py-3">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${severityDot(alert.severity)}`} />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold leading-snug text-slate-200">{alert.message}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      <span>{alert.assetCode || 'Unassigned'}</span>
                      <span className="text-slate-700">•</span>
                      <span>{formatRelative(alert.createdAt)}</span>
                      {!alert.acknowledged && <span className="text-rose-300">Unacknowledged</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </OpsPanel>
        </div>
      </div>

      <OpsPanel
        title="Recent incidents"
        eyebrow="Consolidated incident monitoring"
        action={
          <button
            type="button"
            onClick={() => onOpenTab('incidents')}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 transition hover:border-rose-400/30 hover:text-rose-200"
          >
            <Bell className="h-3.5 w-3.5" /> View all
          </button>
        }
        bodyClassName="p-0"
      >
        <div className="space-y-2 p-3 md:hidden">
          {dashboard.recentIncidents.map((incident) => (
            <button
              key={incident.reference}
              type="button"
              onClick={() => onInspectIncident(incident)}
              className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-3 text-left transition hover:border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-bold text-sky-300">{incident.reference}</p>
                  <p className="mt-1 text-xs font-bold leading-snug text-slate-200">{incident.title}</p>
                </div>
                <StatusPill status={incident.status} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <DomainPill domain={incident.domain} compact />
                <PriorityPill priority={incident.priority} />
                <span className="ml-auto text-[9px] font-semibold text-slate-500">{formatRelative(incident.occurredAt)}</span>
              </div>
              <p className="mt-2 text-[10px] text-slate-500">{incident.locationName}</p>
            </button>
          ))}
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-white/10 bg-white/[0.02] text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Reference</th>
                <th className="px-4 py-2.5">Incident</th>
                <th className="px-4 py-2.5">Domain</th>
                <th className="px-4 py-2.5">Priority</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Reported</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {dashboard.recentIncidents.map((incident) => (
                <tr
                  key={incident.reference}
                  className="cursor-pointer transition hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50"
                  onClick={() => onInspectIncident(incident)}
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') onInspectIncident(incident);
                  }}
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-[10px] font-bold text-sky-300">{incident.reference}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-200">{incident.title}</p>
                    <p className="mt-0.5 text-[10px] text-slate-500">{incident.locationName}</p>
                  </td>
                  <td className="px-4 py-3"><DomainPill domain={incident.domain} compact /></td>
                  <td className="px-4 py-3"><PriorityPill priority={incident.priority} /></td>
                  <td className="px-4 py-3"><StatusPill status={incident.status} /></td>
                  <td className="whitespace-nowrap px-4 py-3 text-[10px] font-semibold text-slate-400">{formatRelative(incident.occurredAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </OpsPanel>

      <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
        <ShieldCheck className="h-3.5 w-3.5" />
        Simulated operational data only · No live GPS, AIS, CCTV or drone feeds are connected
      </p>
    </div>
  );
};

export default OperationsOverview;
