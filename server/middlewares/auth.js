const jwt = require('jsonwebtoken');
require('dotenv').config();
const User = require('../models/User')

// isAuth middlware to verify user
exports.isAuth = async (req, res, next) => {
    try {
        // fetching token from cookies
        console.log('Request header: ', req.header("Authorization"));
        const token = req.cookies.token || req.body.token || req.header("Authorization").replace("Bearer ", "");
        
        // in case there is no token
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Token Required!',
            })
        }

        // decoding token
        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log('Decoded Token: ', decode);
            req.user = await User.findById(decode.id).select('-password');
            if(!req.user) {
                return res.status(401).json({
                    success: false,
                    message: 'User Not Found!'
                });
            }
        } catch (err) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Token',
            })
        }
        next();
    } catch(err) {
        return res.status(500).json({
            success: false,
            message: 'Error While Verifying User In isAuth Middleware!',
            error: err.message
        })
    }
}

// isStudent Middleware to verify that the user is student
exports.isStudent = async (req, res, next) => {
    try {
        // fetching user
        const user = req.user;
        if (user.accountType !== 'Student') {
            return res.status(401).json({
                success: false,
                message: 'This is protected route for only students',
            })
        };
        next();
    } catch {
        return res.status(500).json({
            success: false,
            message: 'Error In isStudent Middleware!'
        })
    }
}


// isInstructor Middleware to verify that the user is student
exports.isInstructor = async (req, res, next) => {
    try {
        // fetching user
        const user = req.user;
        if (user.accountType !== 'Instructor') {
            return res.status(401).json({
                success: false,
                message: 'This is protected route for only Instructors',
            })
        };
        next();
    } catch {
        return res.status(500).json({
            success: false,
            message: 'Error In isInstructor Middleware!'
        })
    }
}


// isAdmin Middleware to verify that the user is student
exports.isAdmin = async (req, res, next) => {
    try {
        // fetching user
        const user = req.user;
        if (user.accountType !== 'Admin') {
            return res.status(401).json({
                success: false,
                message: 'This is protected route for only Admins',
            })
        };
        next();
    } catch {
        return res.status(500).json({
            success: false,
            message: 'Error In isAdmin Middleware!'
        })
    }
}