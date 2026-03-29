const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    dueDate: {
        type: Date,
        required: true, 
    },
    category: {
        type: String,
        enum: ['Work', 'Learning', 'Personal', 'Health', 'Content'],
    },
    isAchieved: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now 
    },
    progress: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Goal', goalSchema);