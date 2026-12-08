import crypto from 'node:crypto';
import {
  isSafeHttpUrl,
  isSafePreviewPath,
  sanitizeHttpUrl,
  sanitizePreviewPath,
} from '../models/Project.js';

const SLUG_PATTERN = /^[a-z0-9][a-z0-9-_]{0,99}$/;

function isPlainObject(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function hasUnsafeKeys(value, depth = 0) {
  if (depth > 8 || value === null || typeof value !== 'object') return false;
  if (Array.isArray(value)) {
    return value.some((entry) => hasUnsafeKeys(entry, depth + 1));
  }
  for (const key of Object.keys(value)) {
    if (
      key.includes('$') ||
      key.includes('.') ||
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype'
    ) {
      return true;
    }
    if (hasUnsafeKeys(value[key], depth + 1)) return true;
  }
  return false;
}

function extractBearerToken(authHeader) {
  if (typeof authHeader !== 'string') return '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

export function timingSafeMatch(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string') return false;
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function requireSyncSecret(req, res, next) {
  const configuredSecret =
    typeof process.env.SYNC_SECRET === 'string' ? process.env.SYNC_SECRET.trim() : '';

  if (!configuredSecret) {
    return res.status(503).json({
      error: 'Sync endpoint unavailable: SYNC_SECRET is not configured.',
    });
  }

  const headerSecret =
    typeof req.headers['x-sync-secret'] === 'string' ? req.headers['x-sync-secret'].trim() : '';
  const bearerSecret = extractBearerToken(req.headers.authorization);
  const providedSecret = headerSecret || bearerSecret;

  if (!providedSecret || !timingSafeMatch(providedSecret, configuredSecret)) {
    return res.status(401).json({
      error: 'Unauthorized: invalid or missing sync credentials.',
    });
  }

  return next();
}

function normalizeStringArray(value, { lowercase = false, maxItems = 30, maxItemLength = 64 } = {}) {
  if (value === undefined) return { ok: true, list: [] };
  if (!Array.isArray(value)) {
    return { ok: false, error: 'Expected an array of strings.' };
  }
  const seen = new Set();
  const result = [];
  for (const raw of value) {
    if (typeof raw !== 'string') {
      return { ok: false, error: 'Array elements must be strings.' };
    }
    const trimmed = raw.trim();
    if (trimmed.length > maxItemLength) {
      return { ok: false, error: `Array elements must be <= ${maxItemLength} characters.` };
    }
    const normalized = lowercase ? trimmed.toLowerCase() : trimmed;
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    result.push(normalized);
    if (result.length > maxItems) {
      return { ok: false, error: `Array exceeds maximum of ${maxItems} items.` };
    }
  }
  return { ok: true, list: result };
}

function validateProjectItem(raw, index) {
  if (!isPlainObject(raw) || hasUnsafeKeys(raw)) {
    return { ok: false, error: `Project item at index ${index} must be a safe plain object.` };
  }

  const slug = typeof raw.slug === 'string' ? raw.slug.trim().toLowerCase() : '';
  if (!slug || slug.length > 100 || !SLUG_PATTERN.test(slug)) {
    return {
      ok: false,
      error: `Invalid slug at index ${index}. Must match /^[a-z0-9][a-z0-9-_]{0,99}$/.`,
    };
  }

  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  if (!title || title.length > 160) {
    return {
      ok: false,
      error: `Invalid title for "${slug}". Must be a non-empty string up to 160 characters.`,
    };
  }

  const tagline = raw.tagline === undefined ? '' : typeof raw.tagline === 'string' ? raw.tagline.trim() : null;
  if (tagline === null || tagline.length > 600) {
    return {
      ok: false,
      error: `Invalid tagline for "${slug}". Must be a string up to 600 characters.`,
    };
  }

  const stackCheck = normalizeStringArray(raw.stack, { lowercase: false, maxItems: 30, maxItemLength: 64 });
  if (!stackCheck.ok) {
    return { ok: false, error: `Invalid stack for "${slug}": ${stackCheck.error}` };
  }

  const topicsCheck = normalizeStringArray(raw.topics, { lowercase: true, maxItems: 20, maxItemLength: 64 });
  if (!topicsCheck.ok) {
    return { ok: false, error: `Invalid topics for "${slug}": ${topicsCheck.error}` };
  }

  if (!isSafeHttpUrl(raw.repoUrl) || (typeof raw.repoUrl === 'string' && raw.repoUrl.trim().length > 500)) {
    return { ok: false, error: `Invalid repoUrl for "${slug}". Must be an http/https URL <= 500 characters.` };
  }

  if (!isSafeHttpUrl(raw.liveUrl) || (typeof raw.liveUrl === 'string' && raw.liveUrl.trim().length > 500)) {
    return { ok: false, error: `Invalid liveUrl for "${slug}". Must be an http/https URL <= 500 characters.` };
  }

  if (!isSafePreviewPath(raw.previewImage) || (typeof raw.previewImage === 'string' && raw.previewImage.trim().length > 500)) {
    return {
      ok: false,
      error: `Invalid previewImage for "${slug}". Must be a safe relative path or http/https URL.`,
    };
  }

  let updatedAt = new Date().toISOString();
  if (raw.updatedAt !== undefined && raw.updatedAt !== '') {
    if (
      typeof raw.updatedAt !== 'string' ||
      raw.updatedAt.length > 64 ||
      Number.isNaN(Date.parse(raw.updatedAt))
    ) {
      return { ok: false, error: `Invalid updatedAt timestamp for "${slug}".` };
    }
    updatedAt = new Date(raw.updatedAt).toISOString();
  }

  const readme =
    raw.readme === undefined ? '' : typeof raw.readme === 'string' ? raw.readme.slice(0, 200000) : null;
  if (readme === null) {
    return { ok: false, error: `Invalid readme for "${slug}". Must be a string.` };
  }

  const order =
    raw.order === undefined
      ? index
      : typeof raw.order === 'number' && Number.isFinite(raw.order) && raw.order >= 0 && raw.order <= 10000
        ? Math.trunc(raw.order)
        : null;
  if (order === null) {
    return { ok: false, error: `Invalid order for "${slug}". Must be a number between 0 and 10000.` };
  }

  return {
    ok: true,
    item: {
      slug,
      title,
      tagline,
      stack: stackCheck.list,
      topics: topicsCheck.list,
      repoUrl: sanitizeHttpUrl(raw.repoUrl),
      liveUrl: sanitizeHttpUrl(raw.liveUrl),
      previewImage: sanitizePreviewPath(raw.previewImage),
      readme,
      featured: typeof raw.featured === 'boolean' ? raw.featured : true,
      order,
      source: 'github',
      updatedAt,
    },
  };
}

export function validateSyncPayload(body) {
  let rawItems;
  let prune = false;

  if (Array.isArray(body)) {
    rawItems = body;
  } else if (isPlainObject(body) && !hasUnsafeKeys(body) && Array.isArray(body.projects)) {
    rawItems = body.projects;
    prune = body.prune === true;
  } else if (isPlainObject(body) && !hasUnsafeKeys(body)) {
    rawItems = [body];
  } else {
    return { ok: false, error: 'Request body must be a safe plain project object or { projects: [...] }.' };
  }

  if (rawItems.length === 0 && !prune) {
    return { ok: false, error: 'At least one project object is required.' };
  }

  if (rawItems.length > 100) {
    return { ok: false, error: 'Batch sync exceeds maximum of 100 projects per request.' };
  }

  const normalized = [];
  for (let i = 0; i < rawItems.length; i++) {
    const check = validateProjectItem(rawItems[i], i);
    if (!check.ok) return check;
    normalized.push(check.item);
  }

  return { ok: true, items: normalized, prune };
}
