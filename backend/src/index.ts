import express from 'express';
import cors from 'cors';
import router from './routes.js';
import { initDb, ensureSchema, seedDatabase } from './db.js';

const app = express();
const port = Number(process.env.PORT || 8000);

app.use(cors());
app.use(express.json());
app.use('/api', router);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

async function start() {
  await initDb();
  await ensureSchema();

  if (process.env.SEED_DB === 'true') {
    await seedDatabase();
  }

  app.listen(port, () => {
    console.log(`Node.js backend listening on http://127.0.0.1:${port}`);
  });
}

start().catch((error) => {
  console.error('Failed to start backend:', error);
  process.exit(1);
});
