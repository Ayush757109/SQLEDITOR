const Assignment = require('../models/Assignment');
const { pool } = require('../config/postgres');

/**
 * GET /api/assignments
 * Returns all active assignments (without hintContext or solution)
 */
async function getAll(req, res, next) {
  try {
    const assignments = await Assignment.find({ isActive: true })
      .sort({ orderIndex: 1 })
      .select('-hintContext -solution');

    res.json({ assignments });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/assignments/:id
 * Returns a single assignment + its relevant table schemas from Neon DB
 */
async function getById(req, res, next) {
  try {
    const assignment = await Assignment.findById(req.params.id).select('-hintContext -solution');
    if (!assignment) {
      return res.status(404).json({ error: 'Assignment not found.' });
    }

    // Fetch schemas & sample data for all relevant tables from Neon DB
    const tablesData = {};
    for (const tableName of assignment.relevantTables) {
      const colResult = await pool.query(
        `SELECT column_name, data_type
         FROM information_schema.columns
         WHERE table_name = $1
         ORDER BY ordinal_position`,
        [tableName]
      );

      const rowResult = await pool.query(
        `SELECT * FROM ${tableName} LIMIT 20`
      );

      tablesData[tableName] = {
        columns: colResult.rows.map((r) => ({ name: r.column_name, type: r.data_type })),
        rows: rowResult.rows,
      };
    }

    res.json({ assignment, tables: tablesData });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/assignments/:id/solution
 * Returns the solution SQL for an assignment.
 * Requires authentication — students must be logged in to view solutions.
 * This ensures solutions are accessed intentionally and logged.
 */
async function getSolution(req, res, next) {
  try {
    const assignment = await Assignment.findById(req.params.id).select('+solution');
    if (!assignment) {
      return res.status(404).json({ error: 'Assignment not found.' });
    }

    if (!assignment.solution) {
      return res.status(404).json({ error: 'No solution available for this assignment yet.' });
    }

    res.json({
      assignmentId: assignment._id,
      title: assignment.title,
      solution: assignment.solution,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getById, getSolution };
