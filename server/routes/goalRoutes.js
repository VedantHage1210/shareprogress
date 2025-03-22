const express = require("express");
const { createGoal, getUserGoals, updateGoal, deleteGoal } = require("../controllers/goalController");
const { isAuth } = require('../middlewares/auth')
const router = express.Router();

router.post("/", isAuth, createGoal);
router.get("/", isAuth, getUserGoals);
router.put("/:id", isAuth, updateGoal);
router.delete("/:id", isAuth, deleteGoal);

module.exports = router; 
