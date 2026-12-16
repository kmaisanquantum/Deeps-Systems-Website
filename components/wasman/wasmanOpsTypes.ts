export type WasManDomain = 'land' | 'marine' | 'aerial';

export type WasManTab = 'overview' | 'map' | 'land' | 'marine' | 'aerial' | 'incidents';

export interface WasManAssetEvent {
  id: number | null;
  eventType: string;
  lat: number;
  lng: number;
  locationName: string;
  detail: string;
  speedKph: number | null;
  altitudeM: number | null;
  recordedAt: string;
}

export interface WasManAsset {
  assetCode: string;
  name: string;
  domain: WasManDomain;
  assetType: string;
  status: string;
  lat: number;
  lng: number;
  locationName: string;
  movementStatus: string;
  detail: Record<string, string | number | boolean | null>;
  lastSeen: string;
  history: WasManAssetEvent[];
}

export interface WasManIncident {
  reference: string;
  domain: WasManDomain;
  title: string;
  description: string;
  locationName: string;
  lat: number | null;
  lng: number | null;
  priority: string;
  status: string;
  assetCode: string | null;
  occurredAt: string;
}

export interface WasManAlert {
  alertCode: string;
  assetCode: string | null;
  domain: WasManDomain;
  severity: string;
  message: string;
  acknowledged: boolean;
  createdAt: string;
}

export interface WasManSite {
  siteCode: string;
  name: string;
  domain: WasManDomain;
  siteType: string;
  lat: number;
  lng: number;
  status: string;
}

export interface WasManDomainSummary {
  domain: WasManDomain;
  label: string;
  total: number;
  active: number;
  activeIncidents: number;
}

export interface WasManDashboard {
  generatedAt: string;
  simulation: boolean;
  overallStatus: {
    level: 'operational' | 'degraded' | 'critical';
    label: string;
    message: string;
  };
  summary: {
    totalAssets: number;
    activeLand: number;
    activeMarine: number;
    activeAerial: number;
    activeIncidents: number;
    totalIncidents: number;
    unacknowledgedAlerts: number;
  };
  domains: WasManDomainSummary[];
  recentAlerts: WasManAlert[];
  recentIncidents: WasManIncident[];
}

export interface WasManOpsData {
  dashboard: WasManDashboard;
  assets: WasManAsset[];
  incidents: WasManIncident[];
  sites: WasManSite[];
}
