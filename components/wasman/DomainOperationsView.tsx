import React from 'react';
import { Activity, ArrowRight, MapPin, Radio, Route } from 'lucide-react';
import {
  DomainPill,
  EmptyState,
  OpsPanel,
  StatCard,
  StatusPill,
  domainMeta,
  formatDetailKey,
  formatDetailValue,
  formatEventType,
  formatRelative,
} from './wasmanOpsPrimitives';
import type { WasManAsset, WasManDomain, WasManOpsData } from './wasmanOpsTypes';

const domainCopy: Record<
  WasManDomain,
  {
    title: string;
    description: string;
    assetLabel: string;
    locationLabel: string;
    movementLabel: string;
    historyLabel: string;
    sitesTitle: string;
    sitesDescription: string;
  }
> = {
  land: {
    title: 'Land security operations',
    description: 'Vehicle locations, patrol activity and GPS movement across land-based operations.',
    assetLabel: 'Vehicle',
    locationLabel: 'Operational location',
    movementLabel: 'Movement',
    historyLabel: 'Vehicle history',
    sitesTitle: 'Operational locations',
    sitesDescription: 'Registered command and operations bases for land assets.',
  },
  marine: {
    title: 'Marine security operations',
    description: 'Registered vessels, harbour activity and coastal monitoring locations. Architecture is ready for future AIS integration.',
    assetLabel: 'Vessel',
    locationLabel: 'Vessel location',
    movementLabel: 'Movement',
    historyLabel: 'Maritime movement records',
    sitesTitle: 'Coastal monitoring locations',
    sitesDescription: 'Coastal stations and harbour watch locations in the current simulated picture.',
  },
  aerial: {
    title: 'Aerial security operations',
    description: 'Registered drones, deployment locations and flight activity. Architecture is ready for a future drone API integration.',
    assetLabel: 'Drone',
    locationLabel: 'Deployment location',
    movementLabel: 'Mission status',
    historyLabel: 'Flight activity history',
    sitesTitle: 'Deployment locations',
    sitesDescription: 'Drone bases and launch locations in the current simulated picture.',
  },
};

interface DomainOperationsViewProps {
  domain: WasManDomain;
  data: WasManOpsData;
  selectedAssetCode: string | null;
  onSelectAsset: (asset: WasManAsset) => void;
  onOpenIncidents: () => void;
}

const AssetDetail: React.FC<{ asset: WasManAsset; historyLabel: string }> = ({ asset, historyLabel }) => (
  <div>
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        <p className="font-mono text-[10px] font-bold tracking-wider text-slate-500">{asset.assetCode}</p>
        <h3 className="mt-1 font-montserrat text-lg font-extrabold leading-tight text-white">{asset.name}</h3>
        <p className="mt-1 text-xs text-slate-400">{asset.assetType}</p>
      </div>
      <StatusPill status={asset.status} />
    </div>

    <dl className="grid grid-cols-2 gap-3 text-xs">
      <div>
        <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Location</dt>
        <dd className="mt-0.5 font-semibold text-slate-200">{asset.locationName}</dd>
      </div>
      <div>
        <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Last update</dt>
        <dd className="mt-0.5 font-semibold text-slate-200">{formatRelative(asset.lastSeen)}</dd>
      </div>
      <div>
        <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Coordinates</dt>
        <dd className="mt-0.5 font-mono text-[11px] text-slate-300">
          {asset.lat.toFixed(4)}, {asset.lng.toFixed(4)}
        </dd>
      </div>
      <div>
        <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Movement</dt>
        <dd className="mt-0.5 font-semibold text-slate-200">{asset.movementStatus}</dd>
      </div>
    </dl>

    {Object.keys(asset.detail).length > 0 && (
      <div className="mt-4 border-t border-white/10 pt-3">
        <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">Telemetry and assignment</p>
        <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
          {Object.entries(asset.detail).map(([key, value]) => (
            <div key={key}>
              <dt className="text-slate-500">{formatDetailKey(key)}</dt>
              <dd className="font-semibold text-slate-200">{formatDetailValue(value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    )}

    <div className="mt-4 border-t border-white/10 pt-3">
      <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">{historyLabel}</p>
      {asset.history.length === 0 ? (
        <p className="text-xs text-slate-500">No history recorded.</p>
      ) : (
        <ol className="space-y-3">
          {asset.history.slice(0, 5).map((event) => (
            <li key={`${event.eventType}-${event.recordedAt}`} className="flex gap-2.5">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
              <div>
                <p className="text-[11px] font-bold text-slate-200">{formatEventType(event.eventType)}</p>
                <p className="text-[10px] leading-snug text-slate-500">{event.detail}</p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-600">
                  {formatRelative(event.recordedAt)} · {event.locationName}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  </div>
);

const DomainOperationsView: React.FC<DomainOperationsViewProps> = ({
  domain,
  data,
  selectedAssetCode,
  onSelectAsset,
  onOpenIncidents,
}) => {
  const meta = domainMeta[domain];
  const copy = domainCopy[domain];
  const Icon = meta.icon;
  const assets = data.assets.filter((asset) => asset.domain === domain);
  const active = assets.filter((asset) => asset.status === 'active').length;
  const incidents = data.incidents.filter((incident) => incident.domain === domain);
  const activeIncidents = incidents.filter((incident) => !['resolved', 'closed'].includes(incident.status));
  const sites = data.sites.filter((site) => site.domain === domain);
  const selectedAsset = assets.find((asset) => asset.assetCode === selectedAssetCode) || assets[0] || null;

  return (
    <div className="space-y-4">
      <div className={`rounded-2xl border p-5 ${meta.badge}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black/15">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] opacity-80">{meta.label}</p>
              <h1 className="mt-1 font-montserrat text-2xl font-extrabold text-white">{copy.title}</h1>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300">{copy.description}</p>
            </div>
          </div>
          <span className="rounded-full border border-white/15 bg-black/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
            Simulated data
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label={`Registered ${copy.assetLabel.toLowerCase()}s`} value={assets.length} icon={Icon} accent={domain === 'land' ? 'emerald' : domain === 'marine' ? 'sky' : 'amber'} />
        <StatCard label="Active" value={active} hint="Reporting operational status" icon={Activity} accent="emerald" />
        <StatCard label="Active incidents" value={activeIncidents.length} hint={`${incidents.length} total records`} icon={Radio} accent={activeIncidents.length ? 'rose' : 'slate'} />
        <StatCard label={copy.sitesTitle} value={sites.length} hint={copy.sitesDescription} icon={MapPin} accent="slate" />
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.85fr)]">
        <OpsPanel
          title={`${copy.assetLabel} register`}
          eyebrow="Select a row to inspect"
          action={<span className="font-mono text-[10px] font-bold tabular-nums text-slate-500">{assets.length} records</span>}
          bodyClassName="p-0"
        >
          <div className="space-y-2 p-3 md:hidden">
            {assets.map((asset) => {
              const selected = selectedAsset?.assetCode === asset.assetCode;
              return (
                <button
                  key={asset.assetCode}
                  type="button"
                  onClick={() => onSelectAsset(asset)}
                  className={`w-full rounded-xl border px-3.5 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50 ${
                    selected
                      ? 'border-white/15 bg-white/[0.05]'
                      : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                  }`}
                  aria-pressed={selected}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-200">{asset.name}</p>
                      <p className="mt-0.5 font-mono text-[9px] text-slate-500">{asset.assetCode}</p>
                    </div>
                    <StatusPill status={asset.status} />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3 text-slate-600" /> {asset.locationName}</span>
                    <span>{asset.movementStatus}</span>
                    <span className="ml-auto text-slate-500">{formatRelative(asset.lastSeen)}</span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] text-left text-xs" aria-label={`${meta.label} asset register`}>
              <thead className="border-b border-white/10 bg-white/[0.02] text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">{copy.assetLabel}</th>
                  <th className="hidden px-4 py-2.5 sm:table-cell">{copy.locationLabel}</th>
                  <th className="px-4 py-2.5">{copy.movementLabel}</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="hidden px-4 py-2.5 lg:table-cell">Last update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {assets.map((asset) => {
                  const selected = selectedAsset?.assetCode === asset.assetCode;
                  return (
                    <tr
                      key={asset.assetCode}
                      className={`cursor-pointer transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50 ${selected ? 'bg-white/[0.05]' : 'hover:bg-white/[0.03]'}`}
                      onClick={() => onSelectAsset(asset)}
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') onSelectAsset(asset);
                      }}
                      aria-selected={selected}
                    >
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-200">{asset.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-slate-500">{asset.assetCode}</p>
                      </td>
                      <td className="hidden px-4 py-3 text-slate-400 sm:table-cell">{asset.locationName}</td>
                      <td className="px-4 py-3 text-slate-300">{asset.movementStatus}</td>
                      <td className="px-4 py-3"><StatusPill status={asset.status} /></td>
                      <td className="hidden whitespace-nowrap px-4 py-3 text-[10px] font-semibold text-slate-500 lg:table-cell">
                        {formatRelative(asset.lastSeen)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {assets.length === 0 && (
            <div className="p-4">
              <EmptyState title={`No ${copy.assetLabel.toLowerCase()} records`} description="No assets are registered for this domain." icon={Icon} />
            </div>
          )}
        </OpsPanel>

        <div className="space-y-4">
          <OpsPanel
            title="Selected asset"
            eyebrow={selectedAsset ? selectedAsset.assetCode : 'No selection'}
            action={selectedAsset ? <DomainPill domain={domain} compact /> : undefined}
          >
            {selectedAsset ? (
              <AssetDetail asset={selectedAsset} historyLabel={copy.historyLabel} />
            ) : (
              <EmptyState
                title={`Select a ${copy.assetLabel.toLowerCase()}`}
                description="Choose a record from the register to inspect its status, location and operational history."
                icon={Icon}
              />
            )}
          </OpsPanel>

          <OpsPanel title={copy.sitesTitle} eyebrow="Registered locations">
            <ul className="space-y-2.5">
              {sites.map((site) => (
                <li key={site.siteCode} className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rotate-45 border border-amber-300/60 bg-amber-300/25" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-200">{site.name}</p>
                    <p className="text-[10px] text-slate-500">{site.siteType} · {site.status}</p>
                  </div>
                </li>
              ))}
              {sites.length === 0 && <li className="text-xs text-slate-500">No locations registered.</li>}
            </ul>
            <p className="mt-4 flex items-start gap-2 border-t border-white/10 pt-3 text-[10px] leading-relaxed text-slate-500">
              <Route className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600" />
              {copy.sitesDescription}
            </p>
          </OpsPanel>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
          {incidents.length} incident records linked to {meta.shortLabel.toLowerCase()} operations
        </p>
        <button
          type="button"
          onClick={onOpenIncidents}
          className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-300"
        >
          Use the Incidents module to review all records <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};

export default DomainOperationsView;
