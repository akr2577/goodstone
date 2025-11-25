require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Load data
const loadData = (filename) => {
  try {
    const data = fs.readFileSync(path.join(__dirname, filename), 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error loading ${filename}:`, error.message);
    return [];
  }
};

const goodstoneData = loadData('goodstone.json');
const stonesData = loadData('601stones.json');

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Goodstone API',
    version: '1.0.0',
    endpoints: {
      stones: '/api/stones',
      goodstone: '/api/goodstone',
      search: '/api/search?name=',
      health: '/health'
    }
  });
});

// Get all stones from 601stones.json
app.get('/api/stones', (req, res) => {
  res.json({
    count: stonesData.length,
    data: stonesData
  });
});

// Get all stones from goodstone.json
app.get('/api/goodstone', (req, res) => {
  res.json({
    count: goodstoneData.length,
    data: goodstoneData
  });
});

// Get single stone by ID
app.get('/api/stones/:id', (req, res) => {
  const stone = stonesData.find(s => s.id === parseInt(req.params.id));
  if (!stone) {
    return res.status(404).json({ error: 'Stone not found' });
  }
  res.json(stone);
});

// Search stones by name
app.get('/api/search', (req, res) => {
  const { name } = req.query;
  if (!name) {
    return res.status(400).json({ error: 'Please provide a name parameter' });
  }

  const results = goodstoneData.filter(s =>
    s.english_name.toLowerCase().includes(name.toLowerCase()) ||
    s.thai_name.toLowerCase().includes(name.toLowerCase())
  );

  res.json({
    query: name,
    count: results.length,
    data: results
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Goodstone API running on http://localhost:${PORT}`);
  console.log(`📚 Stones count: ${stonesData.length}`);
  console.log(`💎 Goodstone count: ${goodstoneData.length}`);
});
