import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 4005;

app.use(cors());
app.use(express.json());

// Sample in-memory collection for nursing-station microservice.
const records = [
  {
    id: 1,
    title: 'Nursing-station Default Record',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

app.get('/health', (_req, res) => {
  res.json({ service: 'nursing-station', status: 'ok' });
});

app.get('/api/nursing-station', (_req, res) => {
  res.json(records);
});

app.post('/api/nursing-station', (req, res) => {
  const payload = req.body;

  if (!payload.title) {
    return res.status(400).json({ message: 'title is required' });
  }

  const record = {
    id: records.length + 1,
    ...payload,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  records.push(record);
  res.status(201).json(record);
});

app.listen(port, () => {
  console.log('nursing-station service running on port', port);
});
