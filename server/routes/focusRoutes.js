const express = require('express');
const { createFocusSession, getUserFocusSessions, deleteFocusSession } = require('../controllers/focusController');
const { isAuth } = require('../middlewares/auth'); // Assuming you have an auth middleware
const router = express.Router();

router.post("/", isAuth, createFocusSession);
router.get("/", isAuth, getUserFocusSessions);
router.delete("/:id", isAuth, deleteFocusSession); 

module.exports = router;
