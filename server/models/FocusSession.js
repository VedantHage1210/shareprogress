const mongoose = require('module');

const focusSessionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    duration: Number,
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

module.exports = mongoose.model('FocusSession', focusSessionSchema);