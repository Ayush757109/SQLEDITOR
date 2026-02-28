const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    // SQL concept tags for display and hint context
    expectedConcepts: [String],
    // Context for the LLM to generate good hints (NOT shown to users)
    hintContext: {
      type: String,
      select: false, // Excluded from default queries for security
    },
    // The correct SQL solution — only revealed when user explicitly requests it
    solution: {
      type: String,
      select: false, // Never returned by default — must be explicitly requested
    },
    // Which PostgreSQL tables are relevant for this assignment
    relevantTables: [String],
    isActive: {
      type: Boolean,
      default: true,
    },
    orderIndex: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Assignment', assignmentSchema);
