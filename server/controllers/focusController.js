const FocusSession = require("../models/FocusSession");

// Create a focus session
exports.createFocusSession = async (req, res) => {
  try {
    const { duration, completedAt, startTime, endTime, createdAt } = req.body;
    const session = await FocusSession.create({
      user: req.user._id,
      duration,
      startTime,
      endTime,
      completedAt,
      createdAt,
    });
    res.status(201).json({ success: true, session });
  } catch (error) {
    console.error("Error creating focus session:", error);
    res.status(500).json({ success: false, message: "Failed to create session" });
  }
};

// Get all sessions for logged-in user (for history & analytics)
exports.getUserFocusSessions = async (req, res) => {
  try {
    const sessions = await FocusSession.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, sessions });
  } catch (error) {
    console.error("Error fetching focus sessions:", error);
    res.status(500).json({ success: false, message: "Failed to fetch sessions" });
  }
};

// (Optional) Delete a session
exports.deleteFocusSession = async (req, res) => {
  try {
    await FocusSession.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Session deleted successfully" });
  } catch (error) {
    console.error("Error deleting session:", error);
    res.status(500).json({ success: false, message: "Failed to delete session" });
  }
};
