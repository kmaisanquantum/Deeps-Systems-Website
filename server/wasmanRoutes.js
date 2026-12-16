import express from 'express';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import {
  buildWasManDashboard,
  fetchWasManAlerts,
  fetchWasManAsset,
  fetchWasManAssets,
  fetchWasManIncidents,
  fetchWasManSites,
} from './wasmanData.js';

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  if (leftBuffer.length !== rightBuffer.length) return false;
  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

export function createWasManRouter({
  pool,
  isMockDatabase,
  mockStore,
  jwtSecret,
  accessCode,
  tokenTtlMinutes = 480,
  databaseReady,
}) {
  const router = express.Router();
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { error: 'Too many access attempts. Try again in 15 minutes.' },
  });

  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store, max-age=0');
    next();
  });

  const requireAccess = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Access denied. A WasMan operations session is required.' });
    }
    try {
      const decoded = jwt.verify(header.slice(7), jwtSecret);
      if (decoded.role !== 'wasman_operator' || decoded.scope !== 'wasman:read') {
        return res.status(403).json({ error: 'Access denied. Operations scope required.' });
      }
      req.wasmanOperator = decoded;
      return next();
    } catch {
      return res.status(401).json({ error: 'Invalid or expired operations session.' });
    }
  };

  const ensureDatabase = async () => {
    if (!isMockDatabase && databaseReady) {
      await databaseReady;
    }
  };

  const fail = (res, label, error) => {
    console.error(`[WasMan API] ${label}:`, error);
    return res.status(500).json({ error: 'The operations data service is temporarily unavailable.' });
  };

  router.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'wasman-operations', simulation: true });
  });

  router.post('/auth', authLimiter, (req, res) => {
    const suppliedCode = req.body?.accessCode;
    if (!suppliedCode || !safeEqual(suppliedCode, accessCode)) {
      return res.status(401).json({ error: 'Invalid prototype access code.' });
    }

    const token = jwt.sign(
      { role: 'wasman_operator', scope: 'wasman:read', name: 'Operations Operator' },
      jwtSecret,
      { expiresIn: `${tokenTtlMinutes}m` }
    );

    return res.json({
      token,
      expiresIn: tokenTtlMinutes * 60,
      operator: { name: 'Operations Operator', role: 'Prototype operator' },
      simulation: true,
    });
  });

  router.get('/session', requireAccess, (req, res) => {
    res.json({
      operator: {
        name: req.wasmanOperator.name || 'Operations Operator',
        role: 'Prototype operator',
      },
      expiresAt: req.wasmanOperator.exp
        ? new Date(req.wasmanOperator.exp * 1000).toISOString()
        : null,
      simulation: true,
    });
  });

  router.get('/dashboard', requireAccess, async (req, res) => {
    try {
      await ensureDatabase();
      const [assets, incidents, alerts] = await Promise.all([
        fetchWasManAssets({ pool, isMockDatabase, mockStore }),
        fetchWasManIncidents({ pool, isMockDatabase, mockStore }),
        fetchWasManAlerts({ pool, isMockDatabase, mockStore, limit: 10 }),
      ]);
      return res.json(buildWasManDashboard(assets.assets, incidents.incidents, alerts.alerts));
    } catch (error) {
      return fail(res, 'dashboard', error);
    }
  });

  router.get('/assets', requireAccess, async (req, res) => {
    try {
      await ensureDatabase();
      const result = await fetchWasManAssets({
        pool,
        isMockDatabase,
        mockStore,
        domain: req.query.domain ? String(req.query.domain) : undefined,
        status: req.query.status ? String(req.query.status) : undefined,
        q: req.query.q ? String(req.query.q) : undefined,
      });
      return res.json(result);
    } catch (error) {
      return fail(res, 'assets', error);
    }
  });

  router.get('/assets/:assetCode', requireAccess, async (req, res) => {
    try {
      await ensureDatabase();
      const result = await fetchWasManAsset({
        pool,
        isMockDatabase,
        mockStore,
        assetCode: req.params.assetCode,
      });
      if (!result) return res.status(404).json({ error: 'Asset not found.' });
      return res.json(result);
    } catch (error) {
      return fail(res, 'asset detail', error);
    }
  });

  router.get('/incidents', requireAccess, async (req, res) => {
    try {
      await ensureDatabase();
      const result = await fetchWasManIncidents({
        pool,
        isMockDatabase,
        mockStore,
        domain: req.query.domain ? String(req.query.domain) : undefined,
        status: req.query.status ? String(req.query.status) : undefined,
        priority: req.query.priority ? String(req.query.priority) : undefined,
      });
      return res.json(result);
    } catch (error) {
      return fail(res, 'incidents', error);
    }
  });

  router.get('/alerts', requireAccess, async (req, res) => {
    try {
      await ensureDatabase();
      const result = await fetchWasManAlerts({
        pool,
        isMockDatabase,
        mockStore,
        limit: req.query.limit ? Number(req.query.limit) : 20,
      });
      return res.json(result);
    } catch (error) {
      return fail(res, 'alerts', error);
    }
  });

  router.get('/sites', requireAccess, async (req, res) => {
    try {
      await ensureDatabase();
      const result = await fetchWasManSites({
        pool,
        isMockDatabase,
        mockStore,
        domain: req.query.domain ? String(req.query.domain) : undefined,
      });
      return res.json(result);
    } catch (error) {
      return fail(res, 'sites', error);
    }
  });

  return router;
}
