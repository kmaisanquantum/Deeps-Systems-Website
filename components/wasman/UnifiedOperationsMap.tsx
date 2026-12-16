import React, { useEffect, useMemo, useState } from 'react';
import { LocateFixed, Radar, X } from 'lucide-react';
import type { WasManAsset, WasManDomain, WasManSite } from './wasmanOpsTypes';
import {
  DomainPill,
  StatusPill,
  domainMeta,
  formatDetailKey,
  formatDetailValue,
  formatEventType,
  formatRelative,
} from './wasmanOpsPrimitives';

const MAP_BOUNDS = {
  minLng: 140.5,
  maxLng: 156.5,
  minLat: -11.2,
  maxLat: -0.5,
};

type Point = [number, number];

const MAINLAND: Point[] = [
  [140.8, -2.6],
  [142.0, -3.1],
  [143.5, -3.4],
  [144.8, -4.2],
  [145.8, -4.6],
  [147.0, -5.3],
  [148.5, -5.6],
  [149.8, -5.9],
  [151.0, -5.2],
  [152.2, -4.9],
  [153.5, -4.6],
  [154.8, -5.0],
  [155.6, -5.8],
  [155.2, -6.8],
  [154.0, -7.4],
  [152.6, -7.2],
  [151.2, -7.7],
  [150.6, -8.5],
  [150.9, -9.6],
  [150.3, -10.4],
  [149.6, -9.8],
  [149.0, -9.0],
  [148.0, -8.8],
  [147.2, -9.6],
  [146.0, -9.2],
  [145.0, -8.6],
  [144.0, -8.4],
  [142.8, -8.9],
  [141.6, -9.4],
  [140.9, -8.6],
  [140.6, -7.4],
  [141.0, -6.3],
  [140.7, -5.1],
  [140.5, -3.8],
];

const NEW_BRITAIN: Point[] = [
  [148.3, -4.4],
  [149.5, -4.2],
  [150.7, -4.5],
  [151.7, -4.9],
  [152.4, -5.4],
  [152.2, -6.0],
  [151.3, -6.3],
  [150.2, -6.2],
  [149.2, -5.8],
  [148.4, -5.2],
];

const NEW_IRELAND: Point[] = [
  [150.8, -2.6],
  [151.8, -2.5],
  [152.8, -3.1],
  [153.4, -3.9],
  [153.2, -4.6],
  [152.4, -4.8],
  [151.6, -4.3],
  [151.0, -3.6],
];

const BOUGAINVILLE: Point[] = [
  [154.6, -5.3],
  [155.4, -5.4],
  [155.9, -5.9],
  [155.7, -6.5],
  [155.0, -7.0],
  [154.5, -6.6],
  [154.4, -5.9],
];

const MANUS: Point[] = [
  [146.4, -1.5],
  [147.2, -1.4],
  [148.0, -1.8],
  [148.2, -2.3],
  [147.5, -2.6],
  [146.7, -2.4],
  [146.3, -2.0],
];

const MILNE_BAY: Point[] = [
  [150.2, -10.1],
  [150.8, -10.0],
  [151.2, -10.5],
  [150.9, -11.0],
  [150.3, -10.9],
];

const ISLANDS: Point[][] = [MAINLAND, NEW_BRITAIN, NEW_IRELAND, BOUGAINVILLE, MANUS, MILNE_BAY];

const PLACE_LABELS: Array<{ name: string; lng: number; lat: number }> = [
  { name: 'Wewak', lng: 143.63, lat: -3.55 },
  { name: 'Madang', lng: 145.79, lat: -5.22 },
  { name: 'Mount Hagen', lng: 144.23, lat: -5.86 },
  { name: 'Goroka', lng: 145.39, lat: -6.08 },
  { name: 'Lae', lng: 147.0, lat: -6.73 },
  { name: 'Port Moresby', lng: 147.18, lat: -9.44 },
  { name: 'Alotau', lng: 150.45, lat: -10.32 },
  { name: 'Rabaul', lng: 152.17, lat: -4.2 },
  { name: 'Kavieng', lng: 150.8, lat: -2.57 },
  { name: 'Buka', lng: 154.67, lat: -5.42 },
];

const project = (lng: number, lat: number) => ({
  x: ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * 1000,
  y: ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * 620,
});

const projectPercent = (lng: number, lat: number) => {
  const point = project(lng, lat);
  return {
    left: Math.max(2, Math.min(98, (point.x / 1000) * 100)),
    top: Math.max(2, Math.min(98, (point.y / 620) * 100)),
  };
};

const polygonPoints = (points: Point[]) =>
  points.map(([lng, lat]) => {
    const point = project(lng, lat);
    return `${point.x},${point.y}`;
  }).join(' ');

interface UnifiedOperationsMapProps {
  assets: WasManAsset[];
  sites?: WasManSite[];
  selectedAsset: WasManAsset | null;
  onSelect: (asset: WasManAsset | null) => void;
  compact?: boolean;
  showFilters?: boolean;
}

const UnifiedOperationsMap: React.FC<UnifiedOperationsMapProps> = ({
  assets,
  sites = [],
  selectedAsset,
  onSelect,
  compact = false,
  showFilters = true,
}) => {
  const [filter, setFilter] = useState<'all' | WasManDomain>('all');

  useEffect(() => {
    if (selectedAsset && filter !== 'all' && selectedAsset.domain !== filter) {
      onSelect(null);
    }
  }, [filter, selectedAsset, onSelect]);

  const visibleAssets = useMemo(
    () => (filter === 'all' ? assets : assets.filter((asset) => asset.domain === filter)),
    [assets, filter]
  );

  const visibleSites = useMemo(
    () => (filter === 'all' ? sites : sites.filter((site) => site.domain === filter)),
    [sites, filter]
  );

  const counts = useMemo(
    () => ({
      all: assets.length,
      land: assets.filter((asset) => asset.domain === 'land').length,
      marine: assets.filter((asset) => asset.domain === 'marine').length,
      aerial: assets.filter((asset) => asset.domain === 'aerial').length,
    }),
    [assets]
  );

  const markerPositions = useMemo(() => {
    const positions = visibleAssets.map((asset) => ({
      asset,
      ...projectPercent(asset.lng, asset.lat),
    }));

    return positions.map((item) => {
      const cluster = positions.filter(
        (other) => Math.hypot(other.left - item.left, other.top - item.top) < 2.6
      );
      if (cluster.length <= 1) return item;

      const clusterIndex = cluster.findIndex(
        (other) => other.asset.assetCode === item.asset.assetCode
      );
      const angle = (clusterIndex / cluster.length) * Math.PI * 2 - Math.PI / 2;
      const radius = Math.min(3.2, 1.6 + cluster.length * 0.35);
      return {
        ...item,
        left: Math.max(2, Math.min(98, item.left + Math.cos(angle) * radius)),
        top: Math.max(2, Math.min(98, item.top + Math.sin(angle) * radius)),
      };
    });
  }, [visibleAssets]);

  const filterButton = (value: 'all' | WasManDomain, label: string, count: number) => {
    const active = filter === value;
    const meta = value === 'all' ? null : domainMeta[value];
    return (
      <button
        key={value}
        type="button"
        onClick={() => setFilter(value)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 ${
          active
            ? value === 'all'
              ? 'border-white/40 bg-white text-[#06111a]'
              : `${meta?.badge || ''} ring-1 ring-current`
            : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
        }`}
        aria-pressed={active}
      >
        {label}
        <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${active ? 'bg-black/15' : 'bg-white/5'}`}>{count}</span>
      </button>
    );
  };

  const mapPanel = (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#04121e] ${compact ? 'h-[340px] sm:h-[380px] xl:h-[560px]' : 'h-[430px] sm:h-[520px]'}`}>
      <svg
        viewBox="0 0 1000 620"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wasman-land-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c2a2c" />
            <stop offset="100%" stopColor="#071d24" />
          </linearGradient>
          <radialGradient id="wasman-ocean-glow" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#0a2a3a" />
            <stop offset="100%" stopColor="#04121e" />
          </radialGradient>
        </defs>
        <rect width="1000" height="620" fill="url(#wasman-ocean-glow)" />
        {Array.from({ length: 9 }).map((_, index) => (
          <line
            key={`v-${index}`}
            x1={index * 125}
            y1="0"
            x2={index * 125}
            y2="620"
            stroke="#164052"
            strokeWidth="0.7"
            strokeDasharray="2 10"
            opacity="0.5"
          />
        ))}
        {Array.from({ length: 7 }).map((_, index) => (
          <line
            key={`h-${index}`}
            x1="0"
            y1={index * 103}
            x2="1000"
            y2={index * 103}
            stroke="#164052"
            strokeWidth="0.7"
            strokeDasharray="2 10"
            opacity="0.5"
          />
        ))}
        {ISLANDS.map((island, index) => (
          <polygon
            key={index}
            points={polygonPoints(island)}
            fill="url(#wasman-land-fill)"
            stroke="#1f6f5c"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        ))}
        {PLACE_LABELS.map((place) => {
          const point = project(place.lng, place.lat);
          return (
            <text
              key={place.name}
              x={point.x}
              y={point.y - 10}
              textAnchor="middle"
              fill="#4c7885"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.04em"
            >
              {place.name}
            </text>
          );
        })}
        <g opacity="0.6">
          <path d="M 930 540 L 944 568 L 930 560 L 916 568 Z" fill="#3f6b7a" />
          <text x="930" y="526" textAnchor="middle" fill="#4c7885" fontSize="10" fontWeight="700">N</text>
        </g>
      </svg>

      {visibleSites.map((site) => {
        const position = projectPercent(site.lng, site.lat);
        return (
          <span
            key={site.siteCode}
            className="absolute z-[5] block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-amber-300/60 bg-amber-300/25"
            style={{ left: `${position.left}%`, top: `${position.top}%` }}
            title={`${site.name} · ${site.siteType}`}
          />
        );
      })}

      {markerPositions.map(({ asset, left, top }) => {
        const meta = domainMeta[asset.domain];
        const Icon = meta.icon;
        const selected = selectedAsset?.assetCode === asset.assetCode;
        return (
          <button
            key={asset.assetCode}
            type="button"
            onClick={() => onSelect(selected ? null : asset)}
            className={`group absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#04121e] text-[#03110c] shadow-lg shadow-black/40 transition-all duration-500 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/80 ${
              selected ? 'z-20 scale-110 ring-2 ring-white' : 'z-10'
            }`}
            style={{ left: `${left}%`, top: `${top}%`, backgroundColor: meta.hex }}
            aria-label={`${asset.name}, ${asset.assetCode}, ${asset.status}, ${asset.locationName}`}
            aria-pressed={selected}
            title={`${asset.name} · ${asset.status}`}
          >
            <Icon className="h-4 w-4" />
            {selected && (
              <span
                className="pointer-events-none absolute -inset-2 -z-10 animate-ping rounded-full border"
                style={{ borderColor: meta.hex }}
              />
            )}
            <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-[#02080d] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white opacity-0 shadow-lg transition group-hover:opacity-100">
              {asset.assetCode}
            </span>
          </button>
        );
      })}

      <div className="pointer-events-none absolute left-3 top-3 rounded-lg border border-white/10 bg-[#02080d]/80 px-2.5 py-1.5 backdrop-blur">
        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">Papua New Guinea</p>
        <p className="text-[10px] font-semibold text-slate-200">Unified operational picture</p>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-[#02080d]/80 px-2.5 py-1.5 backdrop-blur">
        {(['land', 'marine', 'aerial'] as WasManDomain[]).map((domain) => {
          const meta = domainMeta[domain];
          return (
            <span key={domain} className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-300">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: meta.hex }} />
              {meta.shortLabel}
            </span>
          );
        })}
        <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400">
          <span className="h-2 w-2 rotate-45 border border-amber-300/60 bg-amber-300/25" />
          Site
        </span>
      </div>

      <div className="pointer-events-none absolute right-3 top-3 rounded-lg border border-white/10 bg-[#02080d]/80 px-2.5 py-1.5 text-right backdrop-blur">
        <p className="font-mono text-[9px] font-bold tabular-nums text-sky-300">
          {visibleAssets.length} / {assets.length} assets
        </p>
        <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-500">Simulated positions</p>
      </div>
    </div>
  );

  const detailPanel = (
    <aside className="rounded-2xl border border-white/10 bg-[#07131f] p-4">
      {selectedAsset ? (
        <div>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-wider text-slate-500">{selectedAsset.assetCode}</p>
              <h3 className="mt-1 font-montserrat text-lg font-extrabold leading-tight text-white">{selectedAsset.name}</h3>
              <p className="mt-1 text-xs text-slate-400">{selectedAsset.assetType}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="rounded-lg border border-white/10 p-1.5 text-slate-500 transition hover:border-white/20 hover:text-white"
              aria-label="Clear selected asset"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <DomainPill domain={selectedAsset.domain} compact />
            <StatusPill status={selectedAsset.status} />
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Location</dt>
              <dd className="mt-0.5 font-semibold text-slate-200">{selectedAsset.locationName}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Movement</dt>
              <dd className="mt-0.5 font-semibold text-slate-200">{selectedAsset.movementStatus}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Coordinates</dt>
              <dd className="mt-0.5 font-mono text-[11px] text-slate-300">
                {selectedAsset.lat.toFixed(4)}, {selectedAsset.lng.toFixed(4)}
              </dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Last update</dt>
              <dd className="mt-0.5 font-semibold text-slate-200">{formatRelative(selectedAsset.lastSeen)}</dd>
            </div>
          </dl>

          {Object.keys(selectedAsset.detail).length > 0 && (
            <div className="mt-4 border-t border-white/10 pt-3">
              <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">Asset telemetry</p>
              <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-[11px]">
                {Object.entries(selectedAsset.detail).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-slate-500">{formatDetailKey(key)}</dt>
                    <dd className="font-semibold text-slate-200">{formatDetailValue(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {selectedAsset.history.length > 0 && (
            <div className="mt-4 border-t border-white/10 pt-3">
              <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">Recent history</p>
              <ol className="space-y-2.5">
                {selectedAsset.history.slice(0, 3).map((event) => (
                  <li key={`${event.eventType}-${event.recordedAt}`} className="flex gap-2.5">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <div>
                      <p className="text-[11px] font-bold text-slate-200">{formatEventType(event.eventType)}</p>
                      <p className="text-[10px] leading-snug text-slate-500">{event.detail}</p>
                      <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-600">
                        {formatRelative(event.recordedAt)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      ) : (
        <div className="flex min-h-[260px] flex-col items-center justify-center px-4 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
            <LocateFixed className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold text-slate-200">Select an operational asset</p>
          <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-slate-500">
            Choose a marker to inspect its status, telemetry and recent operational history.
          </p>
        </div>
      )}
    </aside>
  );

  return (
    <div className="space-y-3">
      {showFilters && (
        <div className="flex flex-wrap items-center gap-2">
          {filterButton('all', 'All assets', counts.all)}
          {filterButton('land', 'Land', counts.land)}
          {filterButton('marine', 'Marine', counts.marine)}
          {filterButton('aerial', 'Aerial', counts.aerial)}
          <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
            <Radar className="h-3.5 w-3.5" /> Select a marker to inspect
          </span>
        </div>
      )}

      {compact ? (
        mapPanel
      ) : (
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
          {mapPanel}
          {detailPanel}
        </div>
      )}
    </div>
  );
};

export default UnifiedOperationsMap;
