import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ClipboardList, Download, Filter, MapPin } from 'lucide-react';
import {
  DomainPill,
  EmptyState,
  OpsPanel,
  PriorityPill,
  StatCard,
  StatusPill,
  formatDateTime,
  formatRelative,
} from './wasmanOpsPrimitives';
import type { WasManAsset, WasManDomain, WasManIncident } from './wasmanOpsTypes';

interface IncidentMonitoringProps {
  incidents: WasManIncident[];
  assets: WasManAsset[];
  selectedIncident: WasManIncident | null;
  onSelectIncident: (incident: WasManIncident) => void;
}

const activeStatuses = new Set(['open', 'investigating', 'responding', 'monitoring']);

const IncidentMonitoring: React.FC<IncidentMonitoringProps> = ({
  incidents,
  assets,
  selectedIncident,
  onSelectIncident,
}) => {
  const [domainFilter, setDomainFilter] = useState<'all' | WasManDomain>('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const filtered = useMemo(
    () =>
      incidents.filter((incident) => {
        if (domainFilter !== 'all' && incident.domain !== domainFilter) return false;
        if (statusFilter === 'active' && !activeStatuses.has(incident.status)) return false;
        if (statusFilter !== 'all' && statusFilter !== 'active' && incident.status !== statusFilter) return false;
        if (priorityFilter !== 'all' && incident.priority !== priorityFilter) return false;
        return true;
      }),
    [incidents, domainFilter, statusFilter, priorityFilter]
  );

  const selected = filtered.find((incident) => incident.reference === selectedIncident?.reference) || filtered[0] || null;
  const activeIncidents = incidents.filter((incident) => activeStatuses.has(incident.status));
  const criticalIncidents = incidents.filter((incident) => incident.priority === 'critical');
  const resolvedIncidents = incidents.filter((incident) => ['resolved', 'closed'].includes(incident.status));

  const exportCsv = () => {
    const header = ['Reference', 'Domain', 'Title', 'Location', 'Priority', 'Status', 'Asset', 'Occurred At'];
    const rows = filtered.map((incident) => [
      incident.reference,
      incident.domain,
      incident.title,
      incident.locationName,
      incident.priority,
      incident.status,
      incident.assetCode || '',
      incident.occurredAt,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wasman-incident-register.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-rose-400/20 bg-rose-500/[0.06] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/10 text-rose-300">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-rose-300">Central incident monitoring</p>
              <h1 className="mt-1 font-montserrat text-2xl font-extrabold text-white">Consolidated incident records</h1>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300">
                Land, marine and aerial incidents in one register. Priority and status are simulated for this prototype.
              </p>
            </div>
          </div>
          <span className="rounded-full border border-white/15 bg-black/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
            {incidents.length} total records
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Active incidents" value={activeIncidents.length} hint="Open, investigating, responding or monitoring" icon={AlertTriangle} accent="rose" />
        <StatCard label="Critical priority" value={criticalIncidents.length} hint="All statuses" icon={ClipboardList} accent="amber" />
        <StatCard label="Resolved / closed" value={resolvedIncidents.length} hint="Completed records" icon={CheckCircle2} accent="emerald" />
        <StatCard label="Assets referenced" value={new Set(incidents.map((incident) => incident.assetCode).filter(Boolean)).size} hint="Linked operational assets" icon={MapPin} accent="sky" />
      </div>

      <OpsPanel
        title="Incident register"
        eyebrow="Filter and select a record"
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="hidden h-3.5 w-3.5 text-slate-500 sm:block" />
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 transition hover:border-emerald-400/30 hover:text-emerald-200"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
            <select
              value={domainFilter}
              onChange={(event) => setDomainFilter(event.target.value as 'all' | WasManDomain)}
              className="rounded-lg border border-white/10 bg-[#04121e] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 outline-none focus:border-sky-400/50"
              aria-label="Filter incidents by domain"
            >
              <option value="all">All domains</option>
              <option value="land">Land</option>
              <option value="marine">Marine</option>
              <option value="aerial">Aerial</option>
            </select>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-white/10 bg-[#04121e] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 outline-none focus:border-sky-400/50"
              aria-label="Filter incidents by status"
            >
              <option value="all">All statuses</option>
              <option value="active">Active only</option>
              <option value="open">Open</option>
              <option value="investigating">Investigating</option>
              <option value="responding">Responding</option>
              <option value="monitoring">Monitoring</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              className="rounded-lg border border-white/10 bg-[#04121e] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 outline-none focus:border-sky-400/50"
              aria-label="Filter incidents by priority"
            >
              <option value="all">All priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        }
        bodyClassName="p-0"
      >
        <div className="space-y-2 p-3 md:hidden">
          {filtered.map((incident) => {
            const isSelected = selected?.reference === incident.reference;
            return (
              <button
                key={incident.reference}
                type="button"
                onClick={() => onSelectIncident(incident)}
                className={`w-full rounded-xl border px-3.5 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50 ${
                  isSelected
                    ? 'border-white/15 bg-white/[0.05]'
                    : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                }`}
                aria-pressed={isSelected}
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
            );
          })}
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[840px] text-left text-xs" aria-label="Consolidated incident register">
            <thead className="border-b border-white/10 bg-white/[0.02] text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Reference</th>
                <th className="px-4 py-2.5">Incident</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="hidden px-4 py-2.5 lg:table-cell">Location</th>
                <th className="px-4 py-2.5">Priority</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="hidden px-4 py-2.5 xl:table-cell">Reported</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((incident) => {
                const isSelected = selected?.reference === incident.reference;
                return (
                  <tr
                    key={incident.reference}
                    className={`cursor-pointer transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50 ${isSelected ? 'bg-white/[0.05]' : 'hover:bg-white/[0.03]'}`}
                    onClick={() => onSelectIncident(incident)}
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') onSelectIncident(incident);
                    }}
                    aria-selected={isSelected}
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[10px] font-bold text-sky-300">{incident.reference}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-200">{incident.title}</p>
                      <p className="mt-0.5 max-w-[360px] truncate text-[10px] text-slate-500">{incident.description}</p>
                    </td>
                    <td className="px-4 py-3"><DomainPill domain={incident.domain} compact /></td>
                    <td className="hidden px-4 py-3 text-slate-400 lg:table-cell">{incident.locationName}</td>
                    <td className="px-4 py-3"><PriorityPill priority={incident.priority} /></td>
                    <td className="px-4 py-3"><StatusPill status={incident.status} /></td>
                    <td className="hidden whitespace-nowrap px-4 py-3 text-[10px] font-semibold text-slate-500 xl:table-cell">
                      {formatRelative(incident.occurredAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-4">
            <EmptyState
              title="No incidents match these filters"
              description="Adjust the domain, status or priority filters to review other records."
              icon={ClipboardList}
            />
          </div>
        )}
      </OpsPanel>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.85fr)]">
        <OpsPanel title="Selected incident" eyebrow={selected?.reference || 'No selection'}>
          {selected ? (
            <div>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-wider text-slate-500">{selected.reference}</p>
                  <h3 className="mt-1 font-montserrat text-xl font-extrabold leading-tight text-white">{selected.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <PriorityPill priority={selected.priority} />
                  <StatusPill status={selected.status} />
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{selected.description}</p>
              <dl className="mt-5 grid gap-3 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Category</dt>
                  <dd className="mt-1"><DomainPill domain={selected.domain} /></dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Linked asset</dt>
                  <dd className="mt-1 font-mono text-[11px] font-bold text-sky-300">
                    {selected.assetCode || 'Unassigned'}
                    {selected.assetCode && assets.find((asset) => asset.assetCode === selected.assetCode) && (
                      <span className="ml-2 font-sans text-[10px] font-semibold text-slate-400">
                        {assets.find((asset) => asset.assetCode === selected.assetCode)?.name}
                      </span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Location</dt>
                  <dd className="mt-1 font-semibold text-slate-200">{selected.locationName}</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Reported</dt>
                  <dd className="mt-1 font-semibold text-slate-200">{formatDateTime(selected.occurredAt)}</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Coordinates</dt>
                  <dd className="mt-1 font-mono text-[11px] text-slate-300">
                    {selected.lat !== null && selected.lng !== null
                      ? `${selected.lat.toFixed(4)}, ${selected.lng.toFixed(4)}`
                      : '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Age</dt>
                  <dd className="mt-1 font-semibold text-slate-200">{formatRelative(selected.occurredAt)}</dd>
                </div>
              </dl>
            </div>
          ) : (
            <EmptyState
              title="Select an incident"
              description="Choose a record from the register to review its description, location and response status."
              icon={ClipboardList}
            />
          )}
        </OpsPanel>

        <OpsPanel title="Incident mix" eyebrow="Current register">
          <div className="space-y-4">
            {(['land', 'marine', 'aerial'] as WasManDomain[]).map((domain) => {
              const count = incidents.filter((incident) => incident.domain === domain).length;
              const active = activeIncidents.filter((incident) => incident.domain === domain).length;
              const percentage = incidents.length ? Math.round((count / incidents.length) * 100) : 0;
              return (
                <div key={domain}>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <DomainPill domain={domain} compact />
                    <span className="font-mono text-[10px] font-bold tabular-nums text-slate-400">{count} records</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-rose-400/80" style={{ width: `${percentage}%` }} />
                  </div>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-600">{active} active</p>
                </div>
              );
            })}
          </div>
          <p className="mt-5 border-t border-white/10 pt-3 text-[10px] leading-relaxed text-slate-500">
            Incident records are centralised across all three operational domains. Updates are simulated and refreshed by polling.
          </p>
        </OpsPanel>
      </div>
    </div>
  );
};

export default IncidentMonitoring;
