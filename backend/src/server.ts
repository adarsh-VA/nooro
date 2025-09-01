import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import tasksRouter from './routes/task';

const app = express();

// CORS
const origin = process.env.CORS_ORIGIN || 'http://localhost:3000';
app.use(cors({ origin }));
app.use(express.json());

// Health
app.get('/health', (_req, res) => res.json({ ok: true }));

// Routes
app.use('/tasks', tasksRouter);


const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
