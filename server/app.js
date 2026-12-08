import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { SEED_PROJECTS } from './data/seedProjects.js';
import { isMongoReady } from './db.js';
import { hasUnsafeKeys, requireSyncSecret, validateSyncPayload } from './lib/syncValidation.js';
import { Project, serializeProject } from './models/Project.js';

const DEFAULT_DEV_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
];

const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST', 'OPTIONS']);
const BLOCKED_WRITE_UA =
  /(sqlmap|nikto|nmap|masscan|zgrab|dirbuster|gobuster|wpscan|acunetix|nessus|python-requests|python-urllib|scrapy|libwww-perl|go-http-client|curl\/)/i;

function getAllowedOrigins() {
  const configured =
    typeof process.env.CLIENT_ORIGIN === 'string'
      ? process.env.CLIENT_ORIGIN.split(',')
          .map((o) => o.trim().replace(/\/+$/, ''))
          .filter(Boolean)
      : [];
  return new Set([...DEFAULT_DEV_ORIGINS, ...configured]);
}

function sortProjects(list) {
  return [...list].sort((a, b) => {
    if (Boolean(b.featured) !== Boolean(a.featured)) {
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    }
    const orderDiff = (a.order ?? 0) - (b.order ?? 0);
    if (orderDiff !== 0) return orderDiff;
    return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''));
  });
}

function rejectUnsafeQueryParams(req, res, next) {
  if (req.query && hasUnsafeKeys(req.query)) {
    return res.status(400).json({ error: 'Invalid query parameters.' });
  }
  return next();
}

function enforcePostIntegrity(req, res, next) {
  if (req.method !== 'POST') return next();

  const ua = typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'].trim() : '';
  if (!ua || BLOCKED_WRITE_UA.test(ua)) {
    return res.status(403).json({ error: 'Request blocked.' });
  }

  if (!req.is('application/json')) {
    return res.status(415).json({ error: 'Content-Type must be application/json.' });
  }

  return next();
}

export function createApp() {
  const app = express();
  const allowedOrigins = getAllowedOrigins();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: {
          defaultSrc: ["'none'"],
          frameAncestors: ["'none'"],
          baseUri: ["'none'"],
          formAction: ["'none'"],
        },
      },
      referrerPolicy: { policy: 'no-referrer' },
      hsts: { maxAge: 31536000, includeSubDomains: true },
      frameguard: { action: 'deny' },
      xContentTypeOptions: true,
      xPoweredBy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  app.use((req, res, next) => {
    if (!ALLOWED_METHODS.has(req.method)) {
      res.setHeader('Allow', 'GET, HEAD, POST, OPTIONS');
      return res.status(405).json({ error: 'Method not allowed.' });
    }
    return next();
  });

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true);
        const normalized = origin.trim().replace(/\/+$/, '');
        return callback(null, allowedOrigins.has(normalized));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'x-sync-secret'],
    }),
  );

  app.use(enforcePostIntegrity);
  app.use(express.json({ limit: '256kb' }));
  app.use(rejectUnsafeQueryParams);

  const apiReadLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skip: (req) => req.path === '/projects/sync',
    message: { error: 'Too many requests, please try again shortly.' },
  });

  const syncLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many sync attempts, please try again later.' },
  });

  app.use('/api', apiReadLimiter);

  // In-memory catalog used when MONGODB_URI is unset or unavailable
  let memoryProjects = SEED_PROJECTS.map((item, idx) => serializeProject(item, idx));

  app.get('/', (_req, res) => {
    res.json({
      service: 'ax-portfolio-api',
      status: 'ok',
      endpoints: ['/api/health', '/api/projects', '/api/projects/sync'],
    });
  });

  app.get('/api/health', async (_req, res) => {
    const dbConnected = isMongoReady();
    let count = memoryProjects.length;
    let dbState = 'fallback';

    if (dbConnected) {
      try {
        count = await Project.countDocuments();
        dbState = 'connected';
      } catch {
        dbState = 'fallback';
        count = memoryProjects.length;
      }
    }

    res.json({
      status: 'ok',
      db: dbState,
      count,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/projects', async (_req, res) => {
    if (isMongoReady()) {
      try {
        const docs = await Project.find({}).sort({ featured: -1, order: 1, updatedAt: -1 }).lean();
        return res.json(docs.map((doc, idx) => serializeProject(doc, idx)));
      } catch (error) {
        console.warn(`[API] MongoDB read failed (${error.message}); serving fallback catalog.`);
      }
    }

    return res.json(sortProjects(memoryProjects));
  });

  app.post('/api/projects/sync', syncLimiter, requireSyncSecret, async (req, res) => {
    const validation = validateSyncPayload(req.body);
    if (!validation.ok) {
      return res.status(400).json({ error: validation.error });
    }

    const { items: incomingItems, prune } = validation;
    const incomingSlugs = incomingItems.map((item) => item.slug);

    if (isMongoReady()) {
      try {
        let syncedCount = 0;
        for (const item of incomingItems) {
          await Project.findOneAndUpdate(
            { slug: item.slug },
            { $set: item },
            { upsert: true, new: true, runValidators: true },
          ).lean();
          syncedCount += 1;
        }

        let prunedCount = 0;
        if (prune) {
          const pruneResult = await Project.deleteMany({
            source: 'github',
            slug: { $nin: incomingSlugs },
          });
          prunedCount = pruneResult.deletedCount || 0;
        }

        const total = await Project.countDocuments();
        return res.json({
          synced: syncedCount,
          pruned: prunedCount,
          total,
          mode: 'mongodb',
        });
      } catch (error) {
        console.warn(`[API] MongoDB sync failed (${error.message}); falling back to memory store.`);
      }
    }

    let syncedCount = 0;
    for (const item of incomingItems) {
      const existingIndex = memoryProjects.findIndex((p) => p.slug === item.slug);
      if (existingIndex >= 0) {
        memoryProjects[existingIndex] = serializeProject(
          {
            ...memoryProjects[existingIndex],
            ...item,
          },
          existingIndex,
        );
      } else {
        memoryProjects.push(
          serializeProject(
            {
              id: `${Date.now()}-${syncedCount}`,
              ...item,
            },
            memoryProjects.length,
          ),
        );
      }
      syncedCount += 1;
    }

    let prunedCount = 0;
    if (prune) {
      const incomingSet = new Set(incomingSlugs);
      const beforeCount = memoryProjects.length;
      memoryProjects = memoryProjects.filter(
        (p) => (p.source || 'manual') !== 'github' || incomingSet.has(p.slug),
      );
      prunedCount = beforeCount - memoryProjects.length;
    }

    return res.json({
      synced: syncedCount,
      pruned: prunedCount,
      total: memoryProjects.length,
      mode: 'memory',
    });
  });

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found.' });
  });

  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ error: 'Invalid JSON payload.' });
    }
    if (err?.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Request payload exceeds size limit.' });
    }

    const isProd = process.env.NODE_ENV === 'production';
    console.error('[API] Unhandled error:', isProd ? err?.message : err);
    return res.status(err?.statusCode || 500).json({
      error: isProd ? 'Internal server error.' : err?.message || 'Internal server error.',
    });
  });

  return app;
}
