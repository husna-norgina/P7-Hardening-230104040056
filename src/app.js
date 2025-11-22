const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const logger = require('./middlewares/logger');
const limiter = require('./middlewares/limiter');
const errorHandler = require('./middlewares/errorHandler');
const { port, nodeEnv } = require('./utils/env');

const eventRoutes = require('./routes/events.routes');

const app = express();

// Middleware global
app.use(express.json());
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(limiter);
app.use(logger);

// Routes
app.use('/api/events', eventRoutes);

// Info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    service: 'Praktikum 7 - API Hardening',
    resource: 'events',
    author: 'Husna Norgina',
    nim: '230104040056',
    environment: nodeEnv,
    time: new Date().toISOString()
  });
});

// Health endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: "ok",
    environment: nodeEnv,
    timestamp: new Date().toISOString()
  });
});

// Internal server error
app.get('/api/test-error', (req, res, next) => {
  const error = new Error("Internal Server Error");
  error.statusCode = 500;
  next(error);
});

// Any endpoint
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: `Endpoint ${req.originalUrl} tidak ditemukan`
  });
});

// Error handler
app.use(errorHandler);

// Start server
app.listen(port, () => console.log(`Server running on port ${port}`));