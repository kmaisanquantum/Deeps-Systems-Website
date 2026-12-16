const MINUTE_MS = 60 * 1000;

const isoFromMinutes = (minutes, now = Date.now()) =>
  new Date(now - Number(minutes) * MINUTE_MS).toISOString();

const dateFromMinutes = (minutes, now = Date.now()) =>
  new Date(now - Number(minutes) * MINUTE_MS);

const assetSeeds = [
  {
    assetCode: 'LND-001',
    name: 'Alpha 1',
    domain: 'land',
    assetType: 'Toyota Land Cruiser 79',
    status: 'active',
    lat: -9.4438,
    lng: 147.1803,
    locationName: 'Port Moresby CBD',
    movementStatus: 'Patrolling',
    lastSeenMinutesAgo: 2,
    detail: {
      speedKph: 42,
      heading: 'NW',
      patrolArea: 'Waigani–CBD corridor',
      crew: 2,
      registration: 'POM-4821',
      radio: 'Channel 3',
    },
  },
  {
    assetCode: 'LND-002',
    name: 'Bravo 2',
    domain: 'land',
    assetType: 'Toyota Hilux',
    status: 'active',
    lat: -6.732,
    lng: 146.999,
    locationName: 'Lae Industrial Zone',
    movementStatus: 'En route',
    lastSeenMinutesAgo: 4,
    detail: {
      speedKph: 58,
      heading: 'SE',
      patrolArea: 'Lae–Nadzab route',
      crew: 2,
      registration: 'LAE-1190',
      radio: 'Channel 5',
    },
  },
  {
    assetCode: 'LND-003',
    name: 'Charlie 3',
    domain: 'land',
    assetType: 'Ford Ranger',
    status: 'idle',
    lat: -5.858,
    lng: 144.23,
    locationName: 'Mount Hagen',
    movementStatus: 'Stationary',
    lastSeenMinutesAgo: 11,
    detail: {
      speedKph: 0,
      heading: 'N',
      patrolArea: 'Mount Hagen town',
      crew: 2,
      registration: 'HGN-7742',
      radio: 'Channel 2',
    },
  },
  {
    assetCode: 'LND-004',
    name: 'Delta 4',
    domain: 'land',
    assetType: 'Toyota Land Cruiser 76',
    status: 'active',
    lat: -5.224,
    lng: 145.785,
    locationName: 'Madang',
    movementStatus: 'Patrolling',
    lastSeenMinutesAgo: 6,
    detail: {
      speedKph: 31,
      heading: 'E',
      patrolArea: 'Madang waterfront',
      crew: 2,
      registration: 'MAD-3318',
      radio: 'Channel 4',
    },
  },
  {
    assetCode: 'LND-005',
    name: 'Echo 5',
    domain: 'land',
    assetType: 'Toyota Coaster',
    status: 'maintenance',
    lat: -4.35,
    lng: 152.27,
    locationName: 'Kokopo Depot',
    movementStatus: 'Workshop',
    lastSeenMinutesAgo: 42,
    detail: {
      speedKph: 0,
      heading: 'N',
      patrolArea: 'Kokopo depot',
      crew: 0,
      registration: 'KOK-2051',
      radio: 'Offline',
      note: 'Scheduled brake service',
    },
  },
  {
    assetCode: 'MAR-101',
    name: 'MV Coastal Sentinel',
    domain: 'marine',
    assetType: 'Patrol vessel',
    status: 'active',
    lat: -9.48,
    lng: 147.15,
    locationName: 'Port Moresby Harbour',
    movementStatus: 'Coastal patrol',
    lastSeenMinutesAgo: 3,
    detail: {
      speedKnots: 12,
      heading: 'W',
      crew: 6,
      captain: 'J. Kila',
      hull: 'POM-441',
      patrolArea: 'Fairfax Harbour approaches',
    },
  },
  {
    assetCode: 'MAR-102',
    name: 'MV Reef Guardian',
    domain: 'marine',
    assetType: 'Harbour patrol vessel',
    status: 'active',
    lat: -6.75,
    lng: 147.02,
    locationName: 'Lae Harbour',
    movementStatus: 'Harbour patrol',
    lastSeenMinutesAgo: 5,
    detail: {
      speedKnots: 8,
      heading: 'NE',
      crew: 5,
      captain: 'M. Tali',
      hull: 'LAE-208',
      patrolArea: 'Lae port channel',
    },
  },
  {
    assetCode: 'MAR-103',
    name: 'MV Island Trader',
    domain: 'marine',
    assetType: 'Coastal transport',
    status: 'idle',
    lat: -4.2,
    lng: 152.17,
    locationName: 'Rabaul Harbour',
    movementStatus: 'Berthed',
    lastSeenMinutesAgo: 16,
    detail: {
      speedKnots: 0,
      heading: 'N',
      crew: 4,
      captain: 'P. Wari',
      hull: 'RAB-112',
      patrolArea: 'Simpson Harbour',
    },
  },
  {
    assetCode: 'MAR-104',
    name: 'MV Coral Watch',
    domain: 'marine',
    assetType: 'Coastal monitoring vessel',
    status: 'active',
    lat: -10.32,
    lng: 150.45,
    locationName: 'Alotau waters',
    movementStatus: 'Coastal monitoring',
    lastSeenMinutesAgo: 7,
    detail: {
      speedKnots: 10,
      heading: 'SE',
      crew: 4,
      captain: 'L. Gima',
      hull: 'ALO-305',
      patrolArea: 'Milne Bay coastal approaches',
    },
  },
  {
    assetCode: 'AIR-201',
    name: 'Falcon 1',
    domain: 'aerial',
    assetType: 'Surveillance drone',
    status: 'active',
    lat: -9.47,
    lng: 147.12,
    locationName: 'Port Moresby',
    movementStatus: 'Aerial patrol',
    lastSeenMinutesAgo: 1,
    detail: {
      altitudeM: 120,
      speedKph: 46,
      batteryPct: 78,
      mission: 'Harbour perimeter scan',
      operator: 'R. Sioni',
      serial: 'DRN-POM-01',
    },
  },
  {
    assetCode: 'AIR-202',
    name: 'Kestrel 2',
    domain: 'aerial',
    assetType: 'Surveillance drone',
    status: 'active',
    lat: -6.7,
    lng: 147,
    locationName: 'Lae',
    movementStatus: 'Perimeter scan',
    lastSeenMinutesAgo: 2,
    detail: {
      altitudeM: 90,
      speedKph: 38,
      batteryPct: 64,
      mission: 'Industrial zone perimeter',
      operator: 'T. Nama',
      serial: 'DRN-LAE-02',
    },
  },
  {
    assetCode: 'AIR-203',
    name: 'Albatross 3',
    domain: 'aerial',
    assetType: 'Mapping drone',
    status: 'standby',
    lat: -5.21,
    lng: 145.8,
    locationName: 'Madang',
    movementStatus: 'Hangar standby',
    lastSeenMinutesAgo: 28,
    detail: {
      altitudeM: 0,
      speedKph: 0,
      batteryPct: 100,
      mission: 'Awaiting tasking',
      operator: 'Unassigned',
      serial: 'DRN-MAD-03',
    },
  },
];

const incidentSeeds = [
  {
    reference: 'INC-2026-014',
    domain: 'land',
    title: 'Unauthorised vehicle access',
    description:
      'A vehicle entered a restricted service lane near the Waigani checkpoint. Patrol Alpha 1 is investigating and the access log is being reviewed.',
    locationName: 'Waigani, Port Moresby',
    lat: -9.435,
    lng: 147.19,
    priority: 'high',
    status: 'investigating',
    assetCode: 'LND-001',
    occurredMinutesAgo: 12,
  },
  {
    reference: 'INC-2026-015',
    domain: 'marine',
    title: 'Unidentified vessel near restricted channel',
    description:
      'Coastal patrol reported an unidentified vessel approaching the restricted harbour channel. MV Coastal Sentinel has been directed to intercept and verify.',
    locationName: 'Fairfax Harbour approaches',
    lat: -9.49,
    lng: 147.11,
    priority: 'critical',
    status: 'responding',
    assetCode: 'MAR-101',
    occurredMinutesAgo: 26,
  },
  {
    reference: 'INC-2026-016',
    domain: 'aerial',
    title: 'Drone perimeter alert',
    description:
      'Kestrel 2 detected movement along the eastern perimeter of the industrial zone. The operator is holding the drone on station for a second pass.',
    locationName: 'Lae Industrial Zone',
    lat: -6.71,
    lng: 147.01,
    priority: 'medium',
    status: 'monitoring',
    assetCode: 'AIR-202',
    occurredMinutesAgo: 8,
  },
  {
    reference: 'INC-2026-017',
    domain: 'land',
    title: 'Patrol checkpoint delay',
    description:
      'Charlie 3 reported a delayed checkpoint handover due to a road closure. The patrol resumed its route after local coordination.',
    locationName: 'Mount Hagen',
    lat: -5.86,
    lng: 144.24,
    priority: 'low',
    status: 'resolved',
    assetCode: 'LND-003',
    occurredMinutesAgo: 95,
  },
  {
    reference: 'INC-2026-018',
    domain: 'marine',
    title: 'Coastal sensor activation',
    description:
      'A coastal monitoring sensor was activated near Alotau. MV Coral Watch is conducting a visual check of the shoreline and nearby moorings.',
    locationName: 'Alotau coastal approaches',
    lat: -10.31,
    lng: 150.46,
    priority: 'high',
    status: 'responding',
    assetCode: 'MAR-104',
    occurredMinutesAgo: 18,
  },
  {
    reference: 'INC-2026-019',
    domain: 'aerial',
    title: 'Flight deviation cleared',
    description:
      'Albatross 3 recorded a brief flight-path deviation during a mapping task. The operator confirmed the correction and closed the record.',
    locationName: 'Madang',
    lat: -5.22,
    lng: 145.79,
    priority: 'medium',
    status: 'closed',
    assetCode: 'AIR-203',
    occurredMinutesAgo: 140,
  },
];

const alertSeeds = [
  {
    alertCode: 'ALT-1001',
    assetCode: 'MAR-101',
    domain: 'marine',
    severity: 'critical',
    message: 'Unidentified vessel approaching restricted harbour channel.',
    acknowledged: false,
    minutesAgo: 4,
  },
  {
    alertCode: 'ALT-1002',
    assetCode: 'LND-001',
    domain: 'land',
    severity: 'high',
    message: 'Vehicle stopped inside a monitored geofence for longer than expected.',
    acknowledged: false,
    minutesAgo: 9,
  },
  {
    alertCode: 'ALT-1003',
    assetCode: 'AIR-203',
    domain: 'aerial',
    severity: 'medium',
    message: 'Drone battery telemetry returned to full charge in hangar standby.',
    acknowledged: true,
    minutesAgo: 17,
  },
  {
    alertCode: 'ALT-1004',
    assetCode: 'MAR-104',
    domain: 'marine',
    severity: 'high',
    message: 'Coastal sensor activation received from the Alotau monitoring post.',
    acknowledged: false,
    minutesAgo: 22,
  },
  {
    alertCode: 'ALT-1005',
    assetCode: 'LND-004',
    domain: 'land',
    severity: 'info',
    message: 'Patrol status updated for Delta 4 on the Madang waterfront.',
    acknowledged: true,
    minutesAgo: 34,
  },
];

const siteSeeds = [
  {
    siteCode: 'SITE-POM-CMD',
    name: 'Port Moresby Command Base',
    domain: 'land',
    siteType: 'Command base',
    lat: -9.45,
    lng: 147.18,
    status: 'online',
  },
  {
    siteCode: 'SITE-LAE-OPS',
    name: 'Lae Operations Base',
    domain: 'land',
    siteType: 'Operations base',
    lat: -6.73,
    lng: 147.0,
    status: 'online',
  },
  {
    siteCode: 'SITE-MAD-COAST',
    name: 'Madang Coastal Station',
    domain: 'marine',
    siteType: 'Coastal monitoring post',
    lat: -5.21,
    lng: 145.8,
    status: 'online',
  },
  {
    siteCode: 'SITE-RAB-WATCH',
    name: 'Rabaul Harbour Watch',
    domain: 'marine',
    siteType: 'Coastal monitoring post',
    lat: -4.2,
    lng: 152.17,
    status: 'online',
  },
  {
    siteCode: 'SITE-ALO-COAST',
    name: 'Alotau Coastal Post',
    domain: 'marine',
    siteType: 'Coastal monitoring post',
    lat: -10.32,
    lng: 150.45,
    status: 'online',
  },
  {
    siteCode: 'SITE-POM-AIR',
    name: 'Port Moresby Drone Base',
    domain: 'aerial',
    siteType: 'Drone deployment base',
    lat: -9.47,
    lng: 147.12,
    status: 'online',
  },
  {
    siteCode: 'SITE-LAE-AIR',
    name: 'Lae Drone Base',
    domain: 'aerial',
    siteType: 'Drone deployment base',
    lat: -6.7,
    lng: 147.0,
    status: 'online',
  },
];

const eventTemplates = {
  land: [
    {
      eventType: 'patrol_start',
      minutesAgo: 72,
      latOffset: 0.015,
      lngOffset: -0.012,
      detail: (asset) => `Patrol started from ${asset.locationName} operations base.`,
    },
    {
      eventType: 'gps_update',
      minutesAgo: 46,
      latOffset: 0.008,
      lngOffset: 0.006,
      detail: (asset) =>
        `GPS position update. Speed ${asset.detail.speedKph ?? 0} km/h; heading ${asset.detail.heading ?? 'N'}.`,
    },
    {
      eventType: 'checkpoint',
      minutesAgo: 21,
      latOffset: -0.004,
      lngOffset: 0.009,
      detail: (asset) => `Checkpoint reached: ${asset.detail.patrolArea ?? asset.locationName}.`,
    },
    {
      eventType: 'position',
      minutesAgo: (asset) => asset.lastSeenMinutesAgo,
      latOffset: 0,
      lngOffset: 0,
      detail: (asset) => `Latest position received from ${asset.name}.`,
    },
  ],
  marine: [
    {
      eventType: 'departure',
      minutesAgo: 64,
      latOffset: -0.012,
      lngOffset: -0.018,
      detail: (asset) =>
        `Departed ${asset.locationName}. Crew ${asset.detail.crew ?? '—'}; captain ${asset.detail.captain ?? '—'}.`,
    },
    {
      eventType: 'course_update',
      minutesAgo: 38,
      latOffset: 0.006,
      lngOffset: 0.012,
      detail: (asset) =>
        `Course update: ${asset.detail.heading ?? 'N'}, ${asset.detail.speedKnots ?? 0} knots.`,
    },
    {
      eventType: 'coastal_checkpoint',
      minutesAgo: 19,
      latOffset: -0.005,
      lngOffset: 0.008,
      detail: (asset) => `Coastal checkpoint cleared in ${asset.detail.patrolArea ?? asset.locationName}.`,
    },
    {
      eventType: 'position',
      minutesAgo: (asset) => asset.lastSeenMinutesAgo,
      latOffset: 0,
      lngOffset: 0,
      detail: (asset) => `Latest AIS-style position received from ${asset.name}.`,
    },
  ],
  aerial: [
    {
      eventType: 'mission_start',
      minutesAgo: 58,
      latOffset: 0.012,
      lngOffset: -0.009,
      detail: (asset) => `Mission launched: ${asset.detail.mission ?? 'Aerial monitoring'}.`,
    },
    {
      eventType: 'waypoint',
      minutesAgo: 34,
      latOffset: 0.004,
      lngOffset: 0.007,
      detail: (asset) => `Waypoint reached. Battery ${asset.detail.batteryPct ?? '—'}%.`,
    },
    {
      eventType: 'telemetry',
      minutesAgo: 16,
      latOffset: -0.003,
      lngOffset: 0.004,
      detail: (asset) =>
        `Telemetry nominal. Altitude ${asset.detail.altitudeM ?? 0} m; speed ${asset.detail.speedKph ?? 0} km/h.`,
    },
    {
      eventType: 'position',
      minutesAgo: (asset) => asset.lastSeenMinutesAgo,
      latOffset: 0,
      lngOffset: 0,
      detail: (asset) => `Latest flight position received from ${asset.name}.`,
    },
  ],
};

function buildSeedEvents(asset) {
  return eventTemplates[asset.domain].map((template) => {
    const minutesAgo =
      typeof template.minutesAgo === 'function' ? template.minutesAgo(asset) : template.minutesAgo;
    return {
      assetCode: asset.assetCode,
      eventType: template.eventType,
      lat: Number((asset.lat + template.latOffset).toFixed(6)),
      lng: Number((asset.lng + template.lngOffset).toFixed(6)),
      locationName: asset.locationName,
      detail: template.detail(asset),
      speedKph: asset.detail.speedKph ?? null,
      altitudeM: asset.detail.altitudeM ?? null,
      minutesAgo,
    };
  });
}

const createTablesSql = `
  CREATE TABLE IF NOT EXISTS wasman_assets (
    id SERIAL PRIMARY KEY,
    asset_code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(20) NOT NULL,
    asset_type VARCHAR(120) NOT NULL,
    status VARCHAR(30) NOT NULL,
    lat NUMERIC(9, 6) NOT NULL,
    lng NUMERIC(9, 6) NOT NULL,
    location_name VARCHAR(255) NOT NULL,
    movement_status VARCHAR(120),
    detail JSONB NOT NULL DEFAULT '{}'::jsonb,
    last_seen TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS wasman_asset_events (
    id SERIAL PRIMARY KEY,
    asset_code VARCHAR(50) NOT NULL REFERENCES wasman_assets(asset_code) ON DELETE CASCADE,
    event_type VARCHAR(50) NOT NULL,
    lat NUMERIC(9, 6) NOT NULL,
    lng NUMERIC(9, 6) NOT NULL,
    location_name VARCHAR(255),
    detail TEXT,
    speed_kph NUMERIC(8, 2),
    altitude_m NUMERIC(8, 2),
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS wasman_incidents (
    id SERIAL PRIMARY KEY,
    reference VARCHAR(50) UNIQUE NOT NULL,
    domain VARCHAR(20) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location_name VARCHAR(255) NOT NULL,
    lat NUMERIC(9, 6),
    lng NUMERIC(9, 6),
    priority VARCHAR(20) NOT NULL,
    status VARCHAR(30) NOT NULL,
    asset_code VARCHAR(50),
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS wasman_alerts (
    id SERIAL PRIMARY KEY,
    alert_code VARCHAR(50) UNIQUE NOT NULL,
    asset_code VARCHAR(50),
    domain VARCHAR(20) NOT NULL,
    severity VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    acknowledged BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS wasman_sites (
    id SERIAL PRIMARY KEY,
    site_code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(20) NOT NULL,
    site_type VARCHAR(120) NOT NULL,
    lat NUMERIC(9, 6) NOT NULL,
    lng NUMERIC(9, 6) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'online',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_wasman_assets_domain ON wasman_assets (domain);
  CREATE INDEX IF NOT EXISTS idx_wasman_asset_events_code ON wasman_asset_events (asset_code, recorded_at DESC);
  CREATE INDEX IF NOT EXISTS idx_wasman_incidents_domain ON wasman_incidents (domain, occurred_at DESC);
  CREATE INDEX IF NOT EXISTS idx_wasman_alerts_created ON wasman_alerts (created_at DESC);
`;

export async function initializeWasManDatabase(client) {
  await client.query(createTablesSql);

  const existing = await client.query('SELECT COUNT(*) FROM wasman_assets');
  if (Number(existing.rows[0].count) > 0) return;

  const now = Date.now();

  for (const asset of assetSeeds) {
    await client.query(
      `INSERT INTO wasman_assets (
        asset_code, name, domain, asset_type, status, lat, lng, location_name,
        movement_status, detail, last_seen
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      ON CONFLICT (asset_code) DO NOTHING`,
      [
        asset.assetCode,
        asset.name,
        asset.domain,
        asset.assetType,
        asset.status,
        asset.lat,
        asset.lng,
        asset.locationName,
        asset.movementStatus,
        JSON.stringify(asset.detail),
        dateFromMinutes(asset.lastSeenMinutesAgo, now),
      ]
    );

    for (const event of buildSeedEvents(asset)) {
      await client.query(
        `INSERT INTO wasman_asset_events (
          asset_code, event_type, lat, lng, location_name, detail, speed_kph, altitude_m, recorded_at
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          event.assetCode,
          event.eventType,
          event.lat,
          event.lng,
          event.locationName,
          event.detail,
          event.speedKph,
          event.altitudeM,
          dateFromMinutes(event.minutesAgo, now),
        ]
      );
    }
  }

  for (const incident of incidentSeeds) {
    await client.query(
      `INSERT INTO wasman_incidents (
        reference, domain, title, description, location_name, lat, lng,
        priority, status, asset_code, occurred_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      ON CONFLICT (reference) DO NOTHING`,
      [
        incident.reference,
        incident.domain,
        incident.title,
        incident.description,
        incident.locationName,
        incident.lat,
        incident.lng,
        incident.priority,
        incident.status,
        incident.assetCode,
        dateFromMinutes(incident.occurredMinutesAgo, now),
      ]
    );
  }

  for (const alert of alertSeeds) {
    await client.query(
      `INSERT INTO wasman_alerts (
        alert_code, asset_code, domain, severity, message, acknowledged, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7)
      ON CONFLICT (alert_code) DO NOTHING`,
      [
        alert.alertCode,
        alert.assetCode,
        alert.domain,
        alert.severity,
        alert.message,
        alert.acknowledged,
        dateFromMinutes(alert.minutesAgo, now),
      ]
    );
  }

  for (const site of siteSeeds) {
    await client.query(
      `INSERT INTO wasman_sites (
        site_code, name, domain, site_type, lat, lng, status
      ) VALUES ($1,$2,$3,$4,$5,$6,$7)
      ON CONFLICT (site_code) DO NOTHING`,
      [site.siteCode, site.name, site.domain, site.siteType, site.lat, site.lng, site.status]
    );
  }
}

function parseDetail(value) {
  if (!value) return {};
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return {};
    }
  }
  return value;
}

function toIso(value) {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function mapEventRow(row) {
  return {
    id: row.id ?? null,
    eventType: row.event_type ?? row.eventType,
    lat: Number(row.lat),
    lng: Number(row.lng),
    locationName: row.location_name ?? row.locationName ?? '',
    detail: row.detail ?? '',
    speedKph: row.speed_kph !== null && row.speed_kph !== undefined ? Number(row.speed_kph) : row.speedKph ?? null,
    altitudeM:
      row.altitude_m !== null && row.altitude_m !== undefined ? Number(row.altitude_m) : row.altitudeM ?? null,
    recordedAt: toIso(row.recorded_at ?? row.recordedAt),
  };
}

function mapAssetRow(row, history = []) {
  return {
    assetCode: row.asset_code ?? row.assetCode,
    name: row.name,
    domain: row.domain,
    assetType: row.asset_type ?? row.assetType,
    status: row.status,
    lat: Number(row.lat),
    lng: Number(row.lng),
    locationName: row.location_name ?? row.locationName,
    movementStatus: row.movement_status ?? row.movementStatus ?? '',
    detail: parseDetail(row.detail),
    lastSeen: toIso(row.last_seen ?? row.lastSeen),
    history: [...history]
      .map(mapEventRow)
      .sort((a, b) => new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime()),
  };
}

function mapIncidentRow(row) {
  return {
    reference: row.reference,
    domain: row.domain,
    title: row.title,
    description: row.description,
    locationName: row.location_name ?? row.locationName,
    lat: row.lat !== null && row.lat !== undefined ? Number(row.lat) : null,
    lng: row.lng !== null && row.lng !== undefined ? Number(row.lng) : null,
    priority: row.priority,
    status: row.status,
    assetCode: row.asset_code ?? row.assetCode ?? null,
    occurredAt: toIso(row.occurred_at ?? row.occurredAt),
  };
}

function mapAlertRow(row) {
  return {
    alertCode: row.alert_code ?? row.alertCode,
    assetCode: row.asset_code ?? row.assetCode ?? null,
    domain: row.domain,
    severity: row.severity,
    message: row.message,
    acknowledged: Boolean(row.acknowledged),
    createdAt: toIso(row.created_at ?? row.createdAt),
  };
}

function mapSiteRow(row) {
  return {
    siteCode: row.site_code ?? row.siteCode,
    name: row.name,
    domain: row.domain,
    siteType: row.site_type ?? row.siteType,
    lat: Number(row.lat),
    lng: Number(row.lng),
    status: row.status,
  };
}

export function createWasManMockStore() {
  const now = Date.now();
  return {
    assets: assetSeeds.map((asset) =>
      mapAssetRow(
        {
          ...asset,
          last_seen: isoFromMinutes(asset.lastSeenMinutesAgo, now),
        },
        buildSeedEvents(asset).map((event) => ({
          ...event,
          recorded_at: isoFromMinutes(event.minutesAgo, now),
        }))
      )
    ),
    incidents: incidentSeeds
      .map((incident) =>
        mapIncidentRow({
          ...incident,
          occurred_at: isoFromMinutes(incident.occurredMinutesAgo, now),
        })
      )
      .sort((a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()),
    alerts: alertSeeds
      .map((alert) =>
        mapAlertRow({
          ...alert,
          created_at: isoFromMinutes(alert.minutesAgo, now),
        })
      )
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    sites: siteSeeds.map(mapSiteRow),
  };
}

export async function fetchWasManAssets({ pool, isMockDatabase, mockStore, domain, status, q }) {
  if (isMockDatabase) {
    let assets = [...mockStore.assets];
    if (domain) assets = assets.filter((asset) => asset.domain === domain);
    if (status) assets = assets.filter((asset) => asset.status === status);
    if (q) {
      const needle = String(q).toLowerCase();
      assets = assets.filter((asset) =>
        [asset.name, asset.assetCode, asset.locationName, asset.assetType].some((value) =>
          String(value || '').toLowerCase().includes(needle)
        )
      );
    }
    assets.sort((a, b) => a.domain.localeCompare(b.domain) || a.assetCode.localeCompare(b.assetCode));
    return { assets, total: assets.length };
  }

  const values = [];
  const conditions = [];
  if (domain) {
    values.push(domain);
    conditions.push(`domain = $${values.length}`);
  }
  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }
  if (q) {
    values.push(`%${String(q).trim().toLowerCase()}%`);
    conditions.push(
      `(LOWER(name) LIKE $${values.length} OR LOWER(asset_code) LIKE $${values.length} OR LOWER(location_name) LIKE $${values.length} OR LOWER(asset_type) LIKE $${values.length})`
    );
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const result = await pool.query(
    `SELECT * FROM wasman_assets ${where} ORDER BY domain ASC, asset_code ASC`,
    values
  );

  const codes = result.rows.map((row) => row.asset_code);
  let eventRows = [];
  if (codes.length) {
    const events = await pool.query(
      `SELECT * FROM wasman_asset_events
       WHERE asset_code = ANY($1::varchar[])
       ORDER BY recorded_at DESC`,
      [codes]
    );
    eventRows = events.rows;
  }

  const historyByAsset = new Map();
  for (const event of eventRows) {
    const list = historyByAsset.get(event.asset_code) || [];
    list.push(event);
    historyByAsset.set(event.asset_code, list);
  }

  const assets = result.rows.map((row) => mapAssetRow(row, historyByAsset.get(row.asset_code) || []));
  return { assets, total: assets.length };
}

export async function fetchWasManAsset({ pool, isMockDatabase, mockStore, assetCode }) {
  if (isMockDatabase) {
    const asset = mockStore.assets.find((item) => item.assetCode === assetCode);
    if (!asset) return null;
    return {
      asset,
      incidents: mockStore.incidents.filter((incident) => incident.assetCode === assetCode),
    };
  }

  const result = await pool.query('SELECT * FROM wasman_assets WHERE asset_code = $1', [assetCode]);
  if (!result.rows.length) return null;
  const events = await pool.query(
    'SELECT * FROM wasman_asset_events WHERE asset_code = $1 ORDER BY recorded_at DESC',
    [assetCode]
  );
  const incidents = await pool.query(
    'SELECT * FROM wasman_incidents WHERE asset_code = $1 ORDER BY occurred_at DESC',
    [assetCode]
  );
  return {
    asset: mapAssetRow(result.rows[0], events.rows),
    incidents: incidents.rows.map(mapIncidentRow),
  };
}

export async function fetchWasManIncidents({ pool, isMockDatabase, mockStore, domain, status, priority }) {
  if (isMockDatabase) {
    let incidents = [...mockStore.incidents];
    if (domain) incidents = incidents.filter((incident) => incident.domain === domain);
    if (status) incidents = incidents.filter((incident) => incident.status === status);
    if (priority) incidents = incidents.filter((incident) => incident.priority === priority);
    return { incidents, total: incidents.length };
  }

  const values = [];
  const conditions = [];
  if (domain) {
    values.push(domain);
    conditions.push(`domain = $${values.length}`);
  }
  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }
  if (priority) {
    values.push(priority);
    conditions.push(`priority = $${values.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const result = await pool.query(
    `SELECT * FROM wasman_incidents ${where} ORDER BY occurred_at DESC`,
    values
  );
  const incidents = result.rows.map(mapIncidentRow);
  return { incidents, total: incidents.length };
}

export async function fetchWasManAlerts({ pool, isMockDatabase, mockStore, limit = 10 }) {
  if (isMockDatabase) {
    return { alerts: mockStore.alerts.slice(0, Number(limit) || 10) };
  }
  const result = await pool.query(
    'SELECT * FROM wasman_alerts ORDER BY created_at DESC LIMIT $1',
    [Number(limit) || 10]
  );
  return { alerts: result.rows.map(mapAlertRow) };
}

export async function fetchWasManSites({ pool, isMockDatabase, mockStore, domain }) {
  if (isMockDatabase) {
    const sites = domain ? mockStore.sites.filter((site) => site.domain === domain) : mockStore.sites;
    return { sites };
  }
  const result = domain
    ? await pool.query('SELECT * FROM wasman_sites WHERE domain = $1 ORDER BY name ASC', [domain])
    : await pool.query('SELECT * FROM wasman_sites ORDER BY domain ASC, name ASC');
  return { sites: result.rows.map(mapSiteRow) };
}

export function buildWasManDashboard(assets, incidents, alerts) {
  const activeIncidents = incidents.filter((incident) => !['resolved', 'closed'].includes(incident.status));
  const activeCritical = activeIncidents.filter((incident) => incident.priority === 'critical').length;
  const activeHigh = activeIncidents.filter((incident) => incident.priority === 'high').length;

  const domainLabels = { land: 'Land', marine: 'Marine', aerial: 'Aerial' };
  const domains = Object.keys(domainLabels).map((domain) => {
    const domainAssets = assets.filter((asset) => asset.domain === domain);
    return {
      domain,
      label: domainLabels[domain],
      total: domainAssets.length,
      active: domainAssets.filter((asset) => asset.status === 'active').length,
      activeIncidents: activeIncidents.filter((incident) => incident.domain === domain).length,
    };
  });

  let overallStatus = {
    level: 'operational',
    label: 'Operational',
    message: 'All domains reporting within normal parameters.',
  };
  if (activeCritical > 0) {
    overallStatus = {
      level: 'critical',
      label: 'Critical',
      message: `${activeCritical} critical incident${activeCritical === 1 ? '' : 's'} under active response.`,
    };
  } else if (activeHigh > 0) {
    overallStatus = {
      level: 'degraded',
      label: 'Elevated',
      message: `${activeHigh} high-priority incident${activeHigh === 1 ? '' : 's'} under management.`,
    };
  }

  return {
    generatedAt: new Date().toISOString(),
    simulation: true,
    overallStatus,
    summary: {
      totalAssets: assets.length,
      activeLand: domains.find((item) => item.domain === 'land')?.active || 0,
      activeMarine: domains.find((item) => item.domain === 'marine')?.active || 0,
      activeAerial: domains.find((item) => item.domain === 'aerial')?.active || 0,
      activeIncidents: activeIncidents.length,
      totalIncidents: incidents.length,
      unacknowledgedAlerts: alerts.filter((alert) => !alert.acknowledged).length,
    },
    domains,
    recentAlerts: alerts.slice(0, 6),
    recentIncidents: incidents.slice(0, 6),
  };
}
