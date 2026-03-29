const express = require('express');
const router = express.Router();
const { signup, sendOTP, login, validateToken } = require('../controllers/authController');
const { isAuth } = require('../middlewares/auth');

router.post('/signup', signup);
router.post('/login', login);
router.post('/sendotp', sendOTP);
router.get('/validate-token', isAuth, validateToken);

module.exports = router;
