import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import progressRouter from './routes/progress.js';

const app = express();
const PORT = Number(process.env.PORT || 8002);

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'gamification-service' });
});

app.use('/api/v1', progressRouter);

app.listen(PORT, () => {
  console.log(`Gamification service listening on port ${PORT}`);
});
