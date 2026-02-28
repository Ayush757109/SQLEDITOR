const { neon, neonConfig, Pool } = require('@neondatabase/serverless');
const logger = require('../utils/logger');

// Neon recommends enabling fetch-based connection caching for serverless environments.
// This avoids cold-start overhead on repeated requests.
neonConfig.fetchConnectionCache = true;

// Single connection string from Neon dashboard:
// Format: postgresql://<user>:<password>@<host>.neon.tech/<dbname>?sslmode=require
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Copy it from your Neon project dashboard.');
}

// Pool — for controllers that run user SQL queries (concurrent-safe)
// Neon's Pool is API-compatible with pg's Pool, so all existing query calls work unchanged.
const pool = new Pool({
  connectionString,
  // Neon serverless connections are stateless; keep the pool small
  max: 5,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
});

// neon() tagged-template client — lightweight, for simple one-off queries
// Usage: await sql`SELECT * FROM table`
const sql = neon(connectionString);

async function connectNeon() {
  // Verify connection is reachable with a trivial query
  await sql`SELECT 1`;
  logger.info('Neon DB connected ✓');
}

module.exports = { pool, sql, connectNeon };
