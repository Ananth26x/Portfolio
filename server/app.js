import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { SEED_PROJECTS } from './data/seedProjects.js';
import { isMongoReady } from './db.js';
import { requireSyncSecret, validateSyncPayload } from './lib/syncValidation.js';
import { Project, serializeProject } from './models/Project.js';

const DEFAULT_DEV_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
];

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

export function createApp() {
  const app = express();
  const allowedOrigins = getAllowedOrigins();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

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

  app.use(express.json({ limit: '1mb' }));

  const projectsLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 120,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again shortly.' },
  });

  const syncLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 15,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many sync attempts, please try again later.' },
  });

  // In-memory fallback catalog used when MONGODB_URI is unset or unavailable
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

  app.get('/api/projects', projectsLimiter, async (_req, res) => {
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

  return app;
}
