require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { connectMongo } = require('./config/mongo');
const { connectNeon } = require('./config/postgres');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/auth');
const assignmentRoutes = require('./routes/assignments');
const queryRoutes = require('./routes/queries');
const hintRoutes = require('./routes/hints');
const attemptRoutes = require('./routes/attempts');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Security Middleware ────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

// ─── Body Parsing ───────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));

// ─── Request Logging ────────────────────────────────────────
app.use((req, _res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// ─── Routes ─────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/queries', queryRoutes);
app.use('/api/hints', hintRoutes);
app.use('/api/attempts', attemptRoutes);

// ─── Health Check ────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── 404 Handler ────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global Error Handler ───────────────────────────────────
app.use(errorHandler);

// ─── Start ──────────────────────────────────────────────────
async function start() {
  try {
    await connectMongo();
    await connectNeon();
    app.listen(PORT, () => {
      logger.info(`CipherSQLStudio API running on port ${PORT}`);
    });
  } catch (err) {
    logger.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
