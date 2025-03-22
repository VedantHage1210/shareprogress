const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        require: true,
        trim: true,
    },
    lastName: {
        type: String,
        require: true,
        trim: true,
    },
    email: {
        type: String,
        require: true,
        trim: true,
    },
    password: {
        type: String,
        require: true,
        trim: true,
    },
    accountType: {
        type: String,
        enum: ['User', 'Admin'],
        require: true,
    },
    active: {
        type: Boolean,
        default: true,
    },
    approved: {
        type: Boolean,
        default: true,
    },
    additionalDetails: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'Profile'
    },
    image: {
        type: String,
        require: true,
    },
    urlToken: {
        type: String,
    },
    resetPasswordExpires: {
        type: Date,
    }
},
    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
