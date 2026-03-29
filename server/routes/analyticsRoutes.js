const express = require('express');
const { getWeeklyAnalytics } = require('../controllers/analyticsController');
const router = express.Router();
const { isAuth } = require('../middlewares/auth')


// Route to get analytics data for the current week (Monday to Sunday)
router.get('/weekly', isAuth, getWeeklyAnalytics);
 
module.exports = router;
