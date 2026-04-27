const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  algorithmId: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  completedAt: {
    type: Date,
    default: Date.now,
  },
  timeSpentSeconds: {
    type: Number,
    default: 0,
  },
  score: {
    type: Number,
    default: 100, // For gamification/exam mode
  }
});

// Prevent duplicate entries for the same algorithm completion (maybe just update if exists)
ProgressSchema.index({ user: 1, algorithmId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', ProgressSchema);
