const Goal = require("../models/Goal");

// @desc Create a new goal
exports.createGoal = async (req, res) => {
  try {
    const { title, description, dueDate, category } = req.body;
    const userId = req.user._id; // assuming you're using auth middleware to set req.user

    const newGoal = await Goal.create({
      user: userId,
      title,
      description,
      dueDate,
      category,
    });

    if(!title || !description || !dueDate || !category) {
        return res.status(400).json({
            success: false,
            message: 'All Fields Are Required!',
        });
    }

    return res.status(201).json({ success: true, data: newGoal });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get all goals of the logged-in user
exports.getUserGoals = async (req, res) => {
  try {
    const userId = req.user._id;
    const goals = await Goal.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: goals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update a specific goal
exports.updateGoal = async (req, res) => {
  try {
    const goalId = req.params.id;
    const updatedGoal = await Goal.findByIdAndUpdate(goalId, req.body, { new: true });
    res.status(200).json({ success: true, data: updatedGoal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Delete a specific goal
exports.deleteGoal = async (req, res) => {
  try {
    const goalId = req.params.id;
    await Goal.findByIdAndDelete(goalId);
    res.status(200).json({ success: true, message: "Goal deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Mark goal as achieved
exports.markGoalAsAchieved = async (req, res) => {
  try {
    const goalId = req.params.id;
    const updatedGoal = await Goal.findByIdAndUpdate(goalId, { isAchieved: true }, { new: true });
    res.status(200).json({ success: true, data: updatedGoal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
