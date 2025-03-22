const mongoose = require('mongoose');

const subSectionSchema = new mongoose.Schema({
    title: {
        type: String,
        trim: true,
        required: true
    },
    timeDuration: {
        type: String,
    },
    description: {
        type: String,
        trim: true,
        required: true
    },
    videoUrl: {
            type: String,
            required: true,
            trim: true
    }
});

module.exports = mongoose.model("SubSection", subSectionSchema);