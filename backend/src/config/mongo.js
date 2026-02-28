const mongoose = require('mongoose');
const logger = require('../utils/logger');

async function connectMongo() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI is not defined in environment');

  await mongoose.connect(uri);
  logger.info('MongoDB connected');
}

module.exports = { connectMongo };
