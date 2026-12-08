import dotenv from 'dotenv';
import { createApp } from './app.js';
import { connectDatabase } from './db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDatabase();
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[SERVER] Listening on http://localhost:${PORT}`);
  });
}

void startServer();
