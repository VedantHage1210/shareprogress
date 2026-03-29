const mongoose = require('mongoose');

const focusSessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  startTime: {
    type: Date,
    default: Date.now
  },
  endTime: {
    type: Date
  },
  completedAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
  }
}, { timestamps: false });

module.exports = mongoose.model('FocusSession', focusSessionSchema);