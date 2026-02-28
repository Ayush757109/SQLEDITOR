const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Assignment',
      required: true,
    },
    query: {
      type: String,
      required: true,
    },
    // Whether the query executed without errors
    succeeded: {
      type: Boolean,
      default: false,
    },
    // Row count returned
    rowCount: {
      type: Number,
      default: 0,
    },
    // Execution time in ms
    executionTimeMs: {
      type: Number,
    },
    errorMessage: {
      type: String,
    },
  },
  { timestamps: true }
);

// Index for fast lookups by user + assignment
attemptSchema.index({ userId: 1, assignmentId: 1 });

module.exports = mongoose.model('Attempt', attemptSchema);
