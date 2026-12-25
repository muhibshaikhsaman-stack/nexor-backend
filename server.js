require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const workspaceRoutes = require('./routes/workspace');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*', credentials: false }));
app.use(express.json({ limit: '2mb' }));

// Cached MongoDB connection for Vercel Serverless Functions
let cachedPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is missing.');
  }
  if (!cachedPromise) {
    cachedPromise = mongoose.connect(process.env.MONGODB_URI).catch((err) => {
      cachedPromise = null;
      throw err;
    });
  }
  await cachedPromise;
}

// Root route
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'NEXORA Backend API',
    endpoints: ['/api/health', '/api/auth/register', '/api/auth/login', '/api/workspace']
  });
});

// Ensure DB connection for API routes
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    res.status(500).json({ error: 'Database connection failed.', details: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'NEXORA Backend API',
    mongoState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/workspace', workspaceRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Local development only (Vercel uses module.exports)
if (require.main === module) {
  connectDB()
    .then(() => {
      console.log('✅ Connected to MongoDB Atlas (NEXORA)');
      app.listen(PORT, () => {
        console.log(`🚀 NEXORA Backend running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('❌ MongoDB connection failed:', err.message);
      process.exit(1);
    });
}

module.exports = app;
