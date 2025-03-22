const express = require('express');
const router = express.Router();
const { signup, sendOTP, login } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.post('/sendotp', sendOTP)

module.exports = router;
