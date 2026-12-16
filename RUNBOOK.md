# Runbook: Monolithic Single-Container Architecture for Deeps Systems

This document describes the architecture, configuration, operation, and troubleshooting of the unified monolithic Deeps Systems application.

---

## 1. Architectural Overview
Deeps Systems is deployed as a consolidated monolithic single-container application running inside **Coolify**.

* **Frontend Process**: Serves statically compiled React SPA files directly from the `/dist` directory via Express `express.static`.
* **Backend API Process**: Exposes REST endpoints (`/api/inquiries`), public status check routes, and a diagnostic health check endpoint (`/health`) on the same origin.
* **SPA Routing Catch-all**: Routes any request not matching static files or APIs back to `index.html` to fully support client-side deep links (e.g., direct refreshes on `/shop` or `/contact`).
* **Database Platform**: Private PostgreSQL database inside Coolify.

---

## 2. Configuration & Environment Variables

All configuration is managed securely via environment variables. No secrets are exposed to the client-side bundle.

| Environment Variable | Description | Default Fallback |
| :--- | :--- | :--- |
| `PORT` | Listening port for the monolithic server container. | `3000` |
| `VITE_API_BASE_URL` | Build-time frontend API origin. Leave unset for the monolithic same-origin deployment (relative `/api/*` requests); set to the Node backend origin (e.g. `https://api.dspng.tech`) only when the SPA is hosted separately from the server. | `''` (same-origin) |
| `DATABASE_URL` | PostgreSQL connection string or `'mock'` for simulated offline mode. | Uses standard PG credentials or local. |
| `FORMSPREE_URL` | Destination endpoint for best-effort email notification. | `https://formspree.io/f/mqakppov` |
| `MAIL_SALES` | Destination recipient for orders / purchases. | `sales@dspng.tech` |
| `MAIL_ADMIN` | Catch-all admin recipient that is CC'd on everything. | `wokman@dspng.tech` |
| `ADMIN_EMAIL` | Admin authentication email for JWT pricing management login. | `kmaisan@dspng.tech` |
| `ADMIN_PASSWORD_HASH` | Bcrypt hashed password for admin user authentication. | Default hashed credential in server. |
| `JWT_SECRET` | Secret key used to sign admin JWT authorization tokens. | `deeps_systems_jwt_secret_key...` |
| `WASMAN_DEMO_ACCESS_CODE` | Access code for the protected WasMan operations prototype at `/wasman/operations`. Replace the default before production use. | `wasman-demo` |
| `WASMAN_TOKEN_TTL_MINUTES` | Lifetime in minutes for a WasMan operations JWT session. | `480` |
| `SMTP_HOST` | Outgoing SMTP mail server hostname used by Nodemailer to send emails. | `localhost` |
| `SMTP_PORT` | Outgoing SMTP port (587 for STARTTLS submission). | `587` |
| `SMTP_SECURE` | Whether to use implicit TLS. Set to `false` for port 587 STARTTLS; `true` only for port 465. | `false` |
| `SMTP_REQUIRE_TLS` | Whether to force TLS connection upgrade during STARTTLS handshake. | `false` |
| `SMTP_TLS_REJECT_UNAUTHORIZED` | Controls TLS certificate validation. Set to `'false'` in Coolify to allow self-signed or unverified certificates. | `'true'` |
| `SMTP_DEBUG` | Enables verbose Nodemailer connection and socket-level protocol logging. | `false` |
| `SMTP_USER` | SMTP authentication username; also used to derive the `from` sender address. | `''` (empty; if unset, emails are logged instead of sent) |
| `SMTP_PASS` | SMTP authentication password. | `''` (empty; if unset, emails are logged instead of sent) |
| `VISIT_DIGEST_ON_BOOT` | When set to `'true'`, sends the daily visitor report digest immediately on server boot (useful for testing). The digest otherwise runs daily at 11:55 PM local server time. | `false` |
| `USD_TO_PGK_RATE` | Fallback / seed USD to PGK exchange rate when FX provider is offline. | `3.6` |
| `FX_PROVIDER_URL` | Live FX API endpoint URL for real-time USD->PGK exchange rates. | `https://open.er-api.com/v6/latest/USD` |
| `FX_REFRESH_MINUTES` | Interval in minutes to refresh live FX rate cache. | `360` (6 hours) |
| `DEEPS_MARKUP_PERCENT` | Confidential internal margin percentage baked silently into Kina prices. | `10` (10%) |

*Note: In production deployments (e.g., inside Coolify), concrete SMTP credentials (such as `SMTP_HOST=mail.dspng.tech`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_USER=wokman@dspng.tech`, and `SMTP_PASS`) are configured securely as environment secrets within Coolify. Sensitive values like `SMTP_PASS` must never be hardcoded or committed to the codebase.*

---

## 3. CORS Architecture Update

To facilitate seamless panel integrations, the monolithic server allows cross-origin requests.

Permitted CORS origins:
* `https://dspng.tech` (Primary)
* `https://www.dspng.tech` (Primary)
* `https://dspng.space` (AIO Cloud Office Platform)
* `https://www.dspng.space` (AIO Cloud Office Platform)
* `http://localhost:3000` (Local Development)
* `http://localhost:5173` (Local Development)

---

## 4. How to Run Locally

### A. Development Mode (Port 3000 & 3001)
To run frontend and backend processes separately with hot-reloading:

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start Backend Server** (Port 3001, Mock DB mode):
   ```bash
   DATABASE_URL=mock PORT=3001 npm start
   ```
3. **Start Frontend Dev Server** (Port 3000, Vite hot reload):
   ```bash
   npm run dev
   ```

### B. Production-Monolithic Preview (Port 3000)
To verify the single-container execution locally:

1. **Build the Frontend**:
   ```bash
   npm run build
   ```
2. **Start the Monolith**:
   ```bash
   DATABASE_URL=mock PORT=3000 npm start
   ```
3. Open `http://localhost:3000` in your browser. All pages, routers, and forms are fully functional end-to-end.

---

## 5. Diagnostic & Health Monitoring

The monolith provides two distinct diagnostic endpoints:

### A. Internal Diagnostics (`/health`)
* **Route**: `GET /health`
* **Purpose**: Active, deep database-aware testing.
* **Mechanism**: Runs a live query `SELECT NOW()` on the PostgreSQL database.
* **Output**:
  ```json
  {
    "status": "healthy",
    "database": "mocked",
    "timestamp": "2026-07-18T01:35:00.000Z"
  }
  ```
* **Failure Response**: Returns `500 Internal Server Error` in case of database pool connection issues. Use this strictly for internal diagnostic scripting.

### B. External Public Monitoring (`/status` or `/api/status`)
* **Route**: `GET /status`, `GET /api/status`, `HEAD /status`, `HEAD /api/status`
* **Purpose**: Database-independent external liveness check for uptime monitors (such as the dspng.space AIO Connected Sites Monitor).
* **Mechanism**: Checks purely if the Express HTTP server process is running, bypassing database checks (ensuring it returns 200 even during database hiccup intervals).
* **CORS Behavior**: Explicitly sets `Access-Control-Allow-Origin: *` to bypass the default cors strict whitelist and facilitate public checks.
* **Output**:
  ```json
  {
    "status": "online",
    "service": "deeps-systems-website",
    "timestamp": "2026-07-18T01:42:00.000Z"
  }
  ```
* **Monitoring Guidance**: External monitoring platforms should target `https://www.dspng.tech/status` (or `https://www.dspng.tech/api/status`) to establish clean liveness checking.

---

## 6. Inquiries and Orders API & Notifications Specification

All submissions from the Contact form, Shop Service Inquiry form, and Checkout Cart write directly to the database as the source of truth, then trigger background, best-effort direct emails via Nodemailer with intent-based routing and customer-facing confirmations.

### A. Intent-Based Routing Rules:
- **Orders/Purchases (`POST /api/orders`)**: Routed directly to `MAIL_SALES`, with `cc: MAIL_ADMIN` included automatically. Recomputes authoritative product item prices server-side from the database / product catalog (client-submitted prices are ignored), applies a customer-visible 10% GST tax calculation (`tax_amount = round(subtotal * 0.10)`), and requires `phone` and `delivery_address`.
- **Shop Sales Inquiries (`POST /api/inquiries` where `type === 'shop'`)**: Routed directly to `MAIL_SALES`, with `cc: MAIL_ADMIN` included automatically.
- **General Contact Inquiries (`POST /api/inquiries` where `type === 'contact'`)**: Routed by default to `MAIL_ADMIN`. However, if purchase intent is detected (keywords like `buy`, `purchase`, `order`, `price`, `quote`, `cost`, `sales` in subject/message), the message is routed to `MAIL_SALES`.

### B. Automated Customer Confirmations:
- When a valid customer email is provided, an automatic customer-facing confirmation email is sent using the configured sender.
- **Orders**: A detailed order confirmation echoing the assigned Order ID, item list, and grand total in PGK is generated and sent to the customer.
- **Inquiries**: An inquiry confirmation acknowledging receipt of the inquiry and detailing the submitter's message is generated and sent to the customer.

### C. USD→PGK Exchange Rate Architecture & Confidential Margin:
To enforce accounting consistency, Deeps Systems operates on a single backend-controlled USD→PGK exchange rate backed by a live FX provider (`FX_PROVIDER_URL`) with fallback to `USD_TO_PGK_RATE`.
- **Live Rate Caching**: The server queries `open.er-api.com` on startup and refreshes every 6 hours (`FX_REFRESH_MINUTES`). On network or provider errors, it silently maintains the cached/fallback rate without crashing.
- **Confidential Server-Side Markup**: A confidential profit margin (`DEEPS_MARKUP_PERCENT`, defaulting to 10%) is applied strictly inside backend pricing calculations (`price = round(price_usd * liveRate * markupMultiplier)`). The markup is NEVER exposed to customers, returned in public API payloads, or rendered on the public frontend.
- **Currency Paradigm**: Kina (PGK) remains the only primary, charged currency presented to customers on the public frontend. USD is utilized exclusively as the underlying supplier cost base.
- **Public Rate Route**: The `/api/exchange-rate` endpoint exposes the honest base exchange rate (without markup) in the format:
  ```json
  {
    "base": "USD",
    "quote": "PGK",
    "rate": 3.6
  }
  ```
- **Order Auditability & Ledger**: When creating a new order via `POST /api/orders`, the system records the active `exchange_rate`, true supplier USD cost base `total_price_usd`, `tax_amount` (10% GST), and `markup_percent` inside the `orders` database table. Internal sales notifications (`MAIL_SALES`) receive full ledger breakdown including USD cost base, markup percentage, customer phone number, and physical delivery address, while customer confirmation emails show Kina totals (Subtotal, 10% GST Tax, and Grand Total).

### Data Validation Schema:
* `type`: `'contact'` or `'shop'` (Required)
* `name`: string, min length 2 characters (Required)
* `message`: string, min length 10 characters (Required)
* **Conditional Contact Fields**:
  - `email`: Valid RFC 5322 email string (Required for `'contact'`)
  - `subject`: string, min length 4 characters (Required for `'contact'`)
* **Conditional Shop Fields**:
  - `business`: string, non-empty (Required for `'shop'`)
  - `service`: string, non-empty (Required for `'shop'`)

---

## 7. Starlink Catalogue Architecture & Cost-Based Pricing Engine (Phase 1)

### A. Database Schema Extensions & Migration
The existing `products` table is extended using safe `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` migration statements:
- `model`, `description`, `image_url`, `whats_included` (JSONB), `compatibility` (JSONB), `tech_specs` (JSONB), `warranty`, `related_accessories` (JSONB)
- `cost_price_pgk` (NUMERIC(12,2)), `cost_currency` (VARCHAR(8) DEFAULT 'PGK'), `markup_percent` (NUMERIC(5,2) DEFAULT 10)
- `gst_status` (e.g. 'GST inclusive'), `stock_status` ('in_stock')
- `supplier`, `supplier_url`, `supplier_country`, `source_type` ('official_starlink', 'png_supplier', 'au_supplier', 'other_verified', 'unverified')
- `price_verified` (BOOLEAN DEFAULT false), `last_verified_at` (TIMESTAMP WITH TIME ZONE), `installation_available` (BOOLEAN), `product_type` ('hardware', 'accessory', 'installation', 'recurring', 'bundle')

New relational tables created using `CREATE TABLE IF NOT EXISTS`:
- `suppliers (id, name, url, country, notes, created_at)`
- `product_price_history (id, product_sku, cost_price_pgk, markup_percent, selling_price_pgk, source_type, supplier, verified_at, changed_by, created_at)`: Audits price/cost changes.
- `bundles (id, sku UNIQUE, name, description, active, created_at)` and `bundle_items (id, bundle_id FK, product_sku, quantity)`
- `admin_users (id, email UNIQUE, password_hash, role, created_at)`

### B. Cost-Based Pricing Helper (`computeSellingPrice`)
- **Verified Kina Acquisition Rule**: If `cost_price_pgk` is set and `price_verified === true`: `selling = Math.round(cost_price_pgk * (1 + markup_percent / 100))` (PNG retail rounding to nearest whole Kina).
- **Legacy USD Fallback**: If legacy `price_usd` is present: `Math.round(price_usd * getRate() * markupMultiplier * 100) / 100`.
- **Unverified / Contact Rule**: If `price_verified === false` or cost is missing: returns `null`. The public frontend displays "Price: Contact Deeps Systems" with a Request Quote button. No price is ever invented.
- **Confidentiality Guard**: Public `/api/products` never exposes `cost_price_pgk`, `markup_percent`, or markup amounts. Cost/markup visibility is strictly reserved for authenticated admin endpoints (`/api/admin/pricing-dashboard`).

### C. Verified Starlink PNG Benchmarks
- **Starlink Mini Kit** (`starlink-mini`): Cost K1,300 -> Selling K1,430 (source_type='png_supplier', verified=true)
- **Starlink Standard Kit Gen 3** (`starlink-standard`): Cost K1,700 -> Selling K1,870
- **Starlink Enterprise Kit** (`starlink-enterprise`): Cost K1,800 -> Selling K1,980
- **Accessories / Installations / Subscriptions**: Seeded as unverified (`price: null`) with proper `category` and `product_type`.

### D. Admin Authentication & Management APIs
- `POST /api/admin/login`: Rate-limited endpoint verifying admin credentials (bcrypt) and returning a JWT token (24h expiry).
- `requireAdmin` Middleware: Validates Bearer JWT header on protected routes.
- `GET /api/admin/pricing-dashboard`: Admin-only ledger returning totals, verified counts, last update timestamp, and per-product cost/markup/selling breakdowns.
- `GET / POST / PUT /api/admin/products`: CRUD endpoint for products. Cost or markup modifications automatically write an audit entry to `product_price_history`.
- `GET / POST /api/admin/suppliers` & `GET / POST /api/admin/bundles`: Management endpoints for suppliers and product bundles.

---

## 8. Troubleshooting "Failed to submit inquiry"

If a user reports a submission error:
1. **Check the Client UI**: The UI will extract and print the exact, specific diagnostic error message returned from the backend instead of showing a generic text.
2. **Run Health Check**: Query `/health` to verify if the Postgres database is accessible from the container.
3. **Check Container Logs**:
   - `[Database] inquiries table initialized successfully.` indicates correct database tables setup.
   - `[Nodemailer] SMTP notification failed: ...` indicates SMTP failures, but remember that **SMTP failures will NOT fail the user submission** as long as Postgres persists successfully!
