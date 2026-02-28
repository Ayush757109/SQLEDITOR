const { pool } = require('../config/postgres');
const { sanitizeQuery } = require('../utils/sqlSanitizer');
const Attempt = require('../models/Attempt');
const Assignment = require('../models/Assignment');
const logger = require('../utils/logger');

/**
 * POST /api/queries/execute
 * Body: { assignmentId, query }
 *
 * Data Flow:
 * 1. Validate request body
 * 2. Sanitize SQL (security)
 * 3. Execute against PostgreSQL sandbox
 * 4. Save attempt to MongoDB (if user is authenticated)
 * 5. Return results
 */
async function executeQuery(req, res, next) {
  const { assignmentId, query } = req.body;

  if (!assignmentId || !query) {
    return res.status(400).json({ error: 'assignmentId and query are required.' });
  }

  // ── Step 1: Sanitize SQL ─────────────────────────────────
  const { valid, error: sanitizeError, sanitized } = sanitizeQuery(query);
  if (!valid) {
    return res.status(400).json({ error: sanitizeError });
  }

  // ── Step 2: Verify assignment exists ─────────────────────
  const assignment = await Assignment.findById(assignmentId);
  if (!assignment) {
    return res.status(404).json({ error: 'Assignment not found.' });
  }

  const startTime = Date.now();
  let queryResult;
  let succeeded = false;
  let errorMessage = null;

  // ── Step 3: Execute against PostgreSQL ───────────────────
  try {
    const pgResult = await pool.query(sanitized);
    const executionTimeMs = Date.now() - startTime;
    succeeded = true;

    queryResult = {
      columns: pgResult.fields.map((f) => f.name),
      rows: pgResult.rows,
      rowCount: pgResult.rowCount,
      executionTimeMs,
    };

    logger.info(`Query executed in ${executionTimeMs}ms — ${pgResult.rowCount} rows`);
  } catch (pgError) {
    const executionTimeMs = Date.now() - startTime;
    errorMessage = pgError.message;

    queryResult = {
      error: pgError.message,
      executionTimeMs,
    };
  }

  // ── Step 4: Save attempt to MongoDB (optional auth) ──────
  if (req.user) {
    try {
      await Attempt.create({
        userId: req.user._id,
        assignmentId,
        query: sanitized,
        succeeded,
        rowCount: queryResult.rowCount || 0,
        executionTimeMs: queryResult.executionTimeMs,
        errorMessage,
      });
    } catch (mongoErr) {
      // Don't fail the response if attempt logging fails
      logger.error('Failed to save attempt:', mongoErr.message);
    }
  }

  // ── Step 5: Return results ────────────────────────────────
  if (queryResult.error) {
    return res.status(400).json(queryResult);
  }

  res.json(queryResult);
}

module.exports = { executeQuery };
