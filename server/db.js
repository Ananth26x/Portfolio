import mongoose from 'mongoose';
import { SEED_PROJECTS } from './data/seedProjects.js';
import { Project } from './models/Project.js';

let mongoConnected = false;

// Prevent NoSQL operator injection and enforce strict query filtering globally
mongoose.set('sanitizeFilter', true);
mongoose.set('strictQuery', true);

export function isMongoReady() {
  return mongoConnected && mongoose.connection.readyState === 1;
}

export async function connectDatabase() {
  const uri = typeof process.env.MONGODB_URI === 'string' ? process.env.MONGODB_URI.trim() : '';

  if (!uri) {
    mongoConnected = false;
    console.log('[DB] MONGODB_URI not configured; using in-memory seed catalog.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    mongoConnected = true;
    console.log('[DB] Connected to MongoDB.');

    const existingCount = await Project.countDocuments();
    if (existingCount === 0) {
      await Project.insertMany(SEED_PROJECTS);
      console.log(`[DB] Seeded ${SEED_PROJECTS.length} initial projects.`);
    }

    mongoose.connection.on('disconnected', () => {
      mongoConnected = false;
      console.warn('[DB] MongoDB disconnected; falling back to in-memory seed catalog.');
    });

    mongoose.connection.on('reconnected', () => {
      mongoConnected = true;
      console.log('[DB] MongoDB reconnected.');
    });

    return true;
  } catch (error) {
    mongoConnected = false;
    console.warn(`[DB] MongoDB connection failed (${error.message}); using in-memory seed catalog.`);
    return false;
  }
}
