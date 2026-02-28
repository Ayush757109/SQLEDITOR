const logger = require('../utils/logger');

function errorHandler(err, req, res, _next) {
  logger.error(`${err.message} — ${req.method} ${req.path}`);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(', ') });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({ error: `${field} already exists.` });
  }

  const status = err.statusCode || err.status || 500;
  const message = status < 500 ? err.message : 'Internal server error.';

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
