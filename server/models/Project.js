import mongoose from 'mongoose';

const SLUG_REGEX = /^[a-z0-9][a-z0-9-_]{0,99}$/;

export function isSafeHttpUrl(value) {
  if (value === undefined || value === null || value === '') return true;
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function sanitizeHttpUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function isSafePreviewPath(value) {
  if (value === undefined || value === null || value === '') return true;
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return !/[<>'"`]/.test(trimmed);
  }
  return isSafeHttpUrl(trimmed);
}

export function sanitizePreviewPath(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !/[<>'"`]/.test(trimmed)) {
    return trimmed.slice(0, 500);
  }
  return sanitizeHttpUrl(trimmed).slice(0, 500);
}

const projectSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 100,
      match: SLUG_REGEX,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    tagline: {
      type: String,
      default: '',
      trim: true,
      maxlength: 600,
    },
    topics: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.length <= 20 &&
          arr.every((v) => typeof v === 'string' && v.length <= 64),
        message: 'Topics must contain at most 20 strings of <= 64 characters.',
      },
    },
    stack: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.length <= 30 &&
          arr.every((v) => typeof v === 'string' && v.length <= 64),
        message: 'Stack must contain at most 30 strings of <= 64 characters.',
      },
    },
    repoUrl: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
      validate: {
        validator: isSafeHttpUrl,
        message: 'repoUrl must use http:// or https://.',
      },
    },
    liveUrl: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
      validate: {
        validator: isSafeHttpUrl,
        message: 'liveUrl must use http:// or https://.',
      },
    },
    previewImage: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
      validate: {
        validator: isSafePreviewPath,
        message: 'previewImage must be a safe path or http(s) URL.',
      },
    },
    readme: {
      type: String,
      default: '',
      maxlength: 200000,
    },
    featured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
      min: 0,
      max: 10000,
    },
    source: {
      type: String,
      enum: ['github', 'manual'],
      default: 'manual',
    },
    updatedAt: {
      type: String,
      trim: true,
      maxlength: 64,
      default: () => new Date().toISOString(),
    },
  },
  {
    strict: true,
    strictQuery: true,
    timestamps: true,
  },
);

export function serializeProject(doc, fallbackIndex = 0) {
  return {
    id: doc._id ? String(doc._id) : String(doc.id || fallbackIndex + 1),
    slug: String(doc.slug || '').trim().toLowerCase(),
    title: String(doc.title || '').trim(),
    tagline: typeof doc.tagline === 'string' ? doc.tagline.trim() : '',
    topics: Array.isArray(doc.topics) ? doc.topics.filter((v) => typeof v === 'string') : [],
    stack: Array.isArray(doc.stack) ? doc.stack.filter((v) => typeof v === 'string') : [],
    repoUrl: sanitizeHttpUrl(doc.repoUrl),
    liveUrl: sanitizeHttpUrl(doc.liveUrl),
    previewImage: sanitizePreviewPath(doc.previewImage),
    readme: typeof doc.readme === 'string' ? doc.readme : '',
    featured: Boolean(doc.featured),
    order: Number.isFinite(doc.order) ? doc.order : fallbackIndex,
    source: doc.source === 'github' ? 'github' : 'manual',
    updatedAt: typeof doc.updatedAt === 'string' && doc.updatedAt ? doc.updatedAt : new Date().toISOString(),
  };
}

export const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
