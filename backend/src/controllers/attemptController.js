const Attempt = require('../models/Attempt');

/**
 * GET /api/attempts?assignmentId=xxx
 * Returns current user's attempts for a given assignment
 */
async function getAttempts(req, res, next) {
  try {
    const { assignmentId } = req.query;

    const filter = { userId: req.user._id };
    if (assignmentId) filter.assignmentId = assignmentId;

    const attempts = await Attempt.find(filter)
      .sort({ createdAt: -1 })
      .limit(50)
      .select('-__v');

    res.json({ attempts });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAttempts };
