# WasMan Operations Prototype (Article 1.3)

## Purpose

This is a working prototype of the WasMan Unified Security Operations Dashboard. It demonstrates how land, marine and aerial security operations can be monitored in one centralised environment instead of three disconnected views.

The prototype is intentionally isolated from the public marketing pages:

- Route: `/wasman/operations`
- Entry point: the “Open operations dashboard” card on `/connected-solutions/wasman`
- Public page remains indexable; the operations route is `noindex, nofollow`
- All operational data is simulated. No live GPS, AIS, CCTV, alarm or drone feeds are connected.

## Architecture

| Layer | Implementation |
| --- | --- |
| Frontend | React + Vite + TypeScript + Tailwind CSS |
| Route shell | `pages/WasManOperationsPage.tsx`; the public Navbar and Footer are hidden on this route |
| Auth gate | `components/wasman/WasManOpsLogin.tsx` + `components/wasman/useWasManOps.ts` |
| Dashboard modules | `OperationsOverview`, `UnifiedOperationsMap`, `DomainOperationsView`, `IncidentMonitoring` |
| Map | Custom SVG map of Papua New Guinea with projected simulated coordinates; no external map tiles or API keys |
| API | `server/wasmanRoutes.js`, mounted at `/api/wasman` |
| Data layer | `server/wasmanData.js`; PostgreSQL in production, in-memory seed store when `DATABASE_URL=mock` |
| Authentication | Code-gated JWT session; `express-rate-limit` on the access endpoint |

The dashboard polls the API every 20 seconds to provide real-time-style refresh behaviour. It does not use WebSockets.

## Dashboard Modules

- **Overview** — unified KPIs, overall operational status, domain readiness, recent alerts, recent incidents and the unified map.
- **Unified map** — all land, marine and aerial assets on one map with category filters and an asset detail panel.
- **Land operations** — vehicle register, status, movement, operational locations and vehicle history.
- **Marine operations** — vessel register, coastal monitoring locations and maritime movement records.
- **Aerial operations** — drone register, deployment locations and flight activity history.
- **Incidents** — consolidated incident register with domain, status and priority filters, plus response status and linked assets.

## Data Model

The server creates these tables automatically during startup migration:

| Table | Purpose |
| --- | --- |
| `wasman_assets` | Land, marine and aerial asset records, coordinates, status and telemetry |
| `wasman_asset_events` | Position, patrol, maritime movement and flight history |
| `wasman_incidents` | Incident reference, category, priority, status and linked asset |
| `wasman_alerts` | Recent operational alerts and acknowledgement state |
| `wasman_sites` | Command bases, coastal monitoring posts and drone deployment locations |

Seed records are inserted only when `wasman_assets` is empty. Existing production data is not overwritten.

## API Endpoints

All endpoints except `/health` and `/auth` require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/wasman/health` | Public prototype health response |
| POST | `/api/wasman/auth` | Exchange the prototype access code for a short-lived JWT |
| GET | `/api/wasman/session` | Validate the current session |
| GET | `/api/wasman/dashboard` | Summary, overall status, alerts and recent incidents |
| GET | `/api/wasman/assets` | Asset register; supports `domain`, `status` and `q` filters |
| GET | `/api/wasman/assets/:assetCode` | Single asset with history and linked incidents |
| GET | `/api/wasman/incidents` | Incident register; supports `domain`, `status` and `priority` filters |
| GET | `/api/wasman/alerts` | Recent alerts; supports `limit` |
| GET | `/api/wasman/sites` | Operational sites; supports `domain` |

## Configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| `WASMAN_DEMO_ACCESS_CODE` | Access code for the prototype login gate | `wasman-demo` |
| `WASMAN_TOKEN_TTL_MINUTES` | JWT lifetime for an operations session | `480` |
| `JWT_SECRET` | Existing application JWT signing secret; also signs operations sessions | Existing fallback in server |

Set `WASMAN_DEMO_ACCESS_CODE` and `JWT_SECRET` explicitly in production. The default demo code is only for local verification and should not be treated as production authentication.

## Run Locally

```bash
npm install
npm run build
DATABASE_URL=mock PORT=3000 npm start
```

Open `http://localhost:3000/wasman/operations` and use the demo code shown on the login screen (`wasman-demo` by default).

For frontend hot reload, run the API and Vite separately:

```bash
DATABASE_URL=mock PORT=3001 npm start
VITE_BACKEND_URL=http://localhost:3001 npm run dev
```

Then open `http://localhost:3000/wasman/operations`.

## Deployment

The prototype deploys with the existing monolithic Express application:

1. Build the frontend with `npm run build`.
2. Start the server with the existing PostgreSQL connection string.
3. Set `WASMAN_DEMO_ACCESS_CODE`, `WASMAN_TOKEN_TTL_MINUTES` and `JWT_SECRET` in the deployment environment.
4. Confirm `/api/wasman/health` responds and `/wasman/operations` serves the SPA shell.

No new runtime dependencies are required. PostgreSQL tables are created by the existing startup migration.

## Verification

- `npx tsc --noEmit`
- `npm run build`
- `curl -X POST /api/wasman/auth` with the configured code
- Confirm 12 assets, 6 incidents and 7 sites in mock mode
- Confirm the dashboard loads on desktop, tablet and mobile without horizontal page overflow
- Confirm the map filters return 5 land, 4 marine and 3 aerial assets
- Confirm the public WasMan page still renders and links to the protected prototype

## Security Notes and Limitations

- The access gate is a prototype gate, not organisation SSO. Replace it with the organisation’s identity provider before production use.
- The JWT is stored in `sessionStorage`; it is not a production session-management design.
- There are no write endpoints in this article. Incident creation, assignment and reporting workflows are read-only simulations.
- The map is a custom SVG visualisation, not a GIS system. Coordinates are approximate and intended to demonstrate the operational model.
- The data is seeded simulation data. Live GPS, AIS, CCTV, sensor, alarm and drone integrations are future work.
- Refresh is polling-based. WebSocket or server-sent events would be the next step for live telemetry.

## Future Integration Points

- GPS/fleet provider API into `wasman_assets` and `wasman_asset_events`
- AIS or maritime provider API for vessel positions
- CCTV/IP camera health and stream metadata
- Drone telemetry and mission API
- Incident write API with assignment, escalation and audit history
- SSO/RBAC for operator, supervisor and administrator roles
- WebSocket or server-sent events for live updates
- PostGIS or a GIS provider if geographic analysis becomes a requirement
