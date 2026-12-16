import React, { useState } from 'react';
import { AlertTriangle, Loader2, RefreshCw, ShieldCheck } from 'lucide-react';
import Seo from '../components/Seo';
import WasManOpsHeader from '../components/wasman/WasManOpsHeader';
import WasManOpsLogin from '../components/wasman/WasManOpsLogin';
import WasManOpsNav from '../components/wasman/WasManOpsNav';
import OperationsOverview from '../components/wasman/OperationsOverview';
import UnifiedOperationsMap from '../components/wasman/UnifiedOperationsMap';
import DomainOperationsView from '../components/wasman/DomainOperationsView';
import IncidentMonitoring from '../components/wasman/IncidentMonitoring';
import { useWasManOps } from '../components/wasman/useWasManOps';
import { OpsPanel } from '../components/wasman/wasmanOpsPrimitives';
import type { WasManAsset, WasManIncident, WasManTab } from '../components/wasman/wasmanOpsTypes';

const LoadingState: React.FC = () => (
  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
    {Array.from({ length: 6 }).map((_, index) => (
      <div key={index} className="h-28 animate-pulse rounded-2xl border border-white/5 bg-white/[0.03]" />
    ))}
    <div className="h-72 animate-pulse rounded-2xl border border-white/5 bg-white/[0.03] sm:col-span-2 xl:col-span-3" />
  </div>
);

const WasManOperationsPage: React.FC = () => {
  const ops = useWasManOps();
  const [activeTab, setActiveTab] = useState<WasManTab>('overview');
  const [selectedAssetCode, setSelectedAssetCode] = useState<string | null>(null);
  const [selectedIncidentRef, setSelectedIncidentRef] = useState<string | null>(null);

  const selectedAsset = ops.data?.assets.find((asset) => asset.assetCode === selectedAssetCode) || null;
  const selectedIncident = ops.data?.incidents.find((incident) => incident.reference === selectedIncidentRef) || null;

  const inspectAsset = (asset: WasManAsset) => {
    setSelectedAssetCode(asset.assetCode);
    setActiveTab('map');
  };

  const inspectIncident = (incident: WasManIncident) => {
    setSelectedIncidentRef(incident.reference);
    setActiveTab('incidents');
  };

  const shell = (children: React.ReactNode) => (
    <div className="relative min-h-screen bg-[#050b12] text-slate-100">
      <Seo
        title="WasMan Operations Prototype | Deeps Systems"
        description="A protected working prototype of the WasMan unified security operations dashboard. Simulated land, marine and aerial data only."
        canonicalUrl="https://dspng.tech/wasman/operations"
        robots="noindex, nofollow"
      />
      <div
        className="pointer-events-none fixed inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <WasManOpsHeader
        operator={ops.operator}
        lastUpdated={ops.lastUpdated}
        isRefreshing={ops.isRefreshing}
        onRefresh={() => void ops.refresh()}
        onLogout={ops.logout}
      />
      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-4 px-3 py-4 sm:px-4 lg:flex-row lg:px-6">
        <WasManOpsNav
          activeTab={activeTab}
          onChange={setActiveTab}
          counts={{
            assets: ops.data?.assets.length || 0,
            land: ops.data?.assets.filter((asset) => asset.domain === 'land').length || 0,
            marine: ops.data?.assets.filter((asset) => asset.domain === 'marine').length || 0,
            aerial: ops.data?.assets.filter((asset) => asset.domain === 'aerial').length || 0,
            incidents: ops.data?.dashboard.summary.activeIncidents || 0,
          }}
        />
        <div className="min-w-0 flex-1">
          {ops.error && ops.data && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs font-semibold text-amber-100">
              <span className="inline-flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" /> {ops.error}
              </span>
              <button type="button" onClick={() => void ops.refresh()} className="rounded-full border border-amber-300/30 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                Retry
              </button>
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );

  if (!ops.token) {
    return (
      <div className="relative min-h-screen bg-[#050b12]">
        <Seo
          title="WasMan Operations Prototype | Deeps Systems"
          description="A protected working prototype of the WasMan unified security operations dashboard. Simulated land, marine and aerial data only."
          canonicalUrl="https://dspng.tech/wasman/operations"
          robots="noindex, nofollow"
        />
        <WasManOpsLogin onLogin={ops.login} isLoggingIn={ops.isLoggingIn} error={ops.authError} />
      </div>
    );
  }

  if (ops.isLoading && !ops.data) {
    return shell(
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin text-emerald-300" /> Loading simulated operations data…
        </div>
        <LoadingState />
      </div>
    );
  }

  if (!ops.data) {
    return shell(
      <OpsPanel title="Operations data unavailable" eyebrow="Connection error">
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <AlertTriangle className="mb-3 h-8 w-8 text-amber-300" />
          <p className="text-sm font-bold text-slate-200">The prototype could not load its data.</p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
            {ops.error || 'Check that the API server and database are running, then try again.'}
          </p>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => void ops.refresh()}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-[#03110c]"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Retry
            </button>
            <button
              type="button"
              onClick={ops.logout}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-bold text-slate-300"
            >
              Sign out
            </button>
          </div>
        </div>
      </OpsPanel>
    );
  }

  return shell(
    <div>
      {activeTab === 'overview' && (
        <OperationsOverview
          data={ops.data}
          onInspectAsset={inspectAsset}
          onInspectIncident={inspectIncident}
          onOpenTab={setActiveTab}
        />
      )}

      {activeTab === 'map' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-sky-400/20 bg-sky-500/[0.06] p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-500/10 text-sky-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-300">Unified map view</p>
                  <h1 className="mt-1 font-montserrat text-2xl font-extrabold text-white">One operational picture</h1>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-300">
                    Land vehicles, marine vessels and aerial assets plotted together. Filter by category, then select any marker to inspect it.
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-black/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                {ops.data.assets.length} simulated assets
              </span>
            </div>
          </div>
          <UnifiedOperationsMap
            assets={ops.data.assets}
            sites={ops.data.sites}
            selectedAsset={selectedAsset}
            onSelect={(asset) => setSelectedAssetCode(asset?.assetCode || null)}
          />
        </div>
      )}

      {(activeTab === 'land' || activeTab === 'marine' || activeTab === 'aerial') && (
        <DomainOperationsView
          domain={activeTab}
          data={ops.data}
          selectedAssetCode={selectedAssetCode}
          onSelectAsset={(asset) => setSelectedAssetCode(asset.assetCode)}
          onOpenIncidents={() => setActiveTab('incidents')}
        />
      )}

      {activeTab === 'incidents' && (
        <IncidentMonitoring
          incidents={ops.data.incidents}
          assets={ops.data.assets}
          selectedIncident={selectedIncident}
          onSelectIncident={(incident) => setSelectedIncidentRef(incident.reference)}
        />
      )}
    </div>
  );
};

export default WasManOperationsPage;
