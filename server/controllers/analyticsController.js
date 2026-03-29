const FocusSession = require("../models/FocusSession");
const Goal = require("../models/Goal");
const Task = require("../models/Task");

// Utility to get current week's Monday and Sunday
const getWeekRange = () => {
  const now = new Date();
  const currentDay = now.getDay(); // Sunday = 0, Monday = 1 ... Saturday = 6
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((currentDay + 6) % 7)); // Move back to Monday
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return { monday, sunday };
};

exports.getWeeklyAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    const { monday, sunday } = getWeekRange();

    // Focus Data for the current week
    const weeklyFocusData = await FocusSession.aggregate([
      {
        $match: {
          user: userId,
          createdAt: { $gte: monday, $lte: sunday }
        }
      },
      {
        $group: {
          _id: { $dayOfWeek: "$createdAt" }, // MongoDB: Sunday=1 to Saturday=7
          totalFocus: { $sum: "$duration" } // timeSpent in minutes
        }
      }
    ]);

    // Initialize week days with 0
    const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const weekDataMap = {};
    daysOfWeek.forEach(day => weekDataMap[day] = 0);

    // Map MongoDB dayOfWeek to our weekDataMap
    weeklyFocusData.forEach(({ _id, totalFocus }) => {
      const jsDayIndex = (_id === 1) ? 6 : _id - 2; // Mongo Sunday=1 => index 6
      if (jsDayIndex >= 0 && jsDayIndex < 7) {
        weekDataMap[daysOfWeek[jsDayIndex]] = totalFocus;
      }
    });

    // Calculate Tasks Completed this week
    const tasksCompletedThisWeek = await Task.countDocuments({
      user: userId, 
      completed: true,
    });

    // Calculate Goals completed this week
    const goalsCompleted = await Goal.countDocuments({
        user: userId,
        progress: 100,
    })

    // Calculate total focus time this week (in minutes)
    const totalFocusMinutes = Object.values(weekDataMap).reduce((acc, min) => acc + min, 0);

    // Dynamically calculate most productive time based on total minutes per day
    const productiveSlots = {
      "Morning (6AM - 12PM)": 0,
      "Afternoon (12PM - 6PM)": 0,
      "Evening (6PM - 12AM)": 0
    };

    const focusSessions = await FocusSession.find({
      user: userId,
      createdAt: { $gte: monday, $lte: sunday }
    });

    focusSessions.forEach(session => {
      const hour = session.createdAt.getHours();
      if (hour >= 6 && hour < 12) productiveSlots["Morning (6AM - 12PM)"] += session.duration;
      else if (hour >= 12 && hour < 18) productiveSlots["Afternoon (12PM - 6PM)"] += session.duration;
      else productiveSlots["Evening (6PM - 12AM)"] += session.duration;
    });

    const productiveArray = Object.entries(productiveSlots).map(([time, minutes]) => ({
      time,
      focusHours: (minutes / 60).toFixed(1),
      percentage: totalFocusMinutes ? ((minutes / totalFocusMinutes) * 100).toFixed(0) : 0
    }));

    // ---------------------- Task Completion Rate by Priority ----------------------
    const priorities = ["low", "medium", "high"];
    const taskCompletionRate = {};

    for (const priority of priorities) {
      const totalTasks = await Task.countDocuments({
        user: userId,
        priority: priority,
      });

      const completedTasks = await Task.countDocuments({
        user: userId,
        priority: priority,
        completed: true,
      });

      taskCompletionRate[priority] = totalTasks > 0 
        ? ((completedTasks / totalTasks) * 100).toFixed(1) 
        : "0.0"; 
    }

    // Final JSON for frontend graph plotting
    res.status(200).json({
      success: true,
      weekGraph: daysOfWeek.map(day => ({
        day,
        focusHours: (weekDataMap[day] / 60).toFixed(1) // convert min -> hr
      })),
      totalFocusHoursThisWeek: (totalFocusMinutes / 60).toFixed(1),
      tasksCompletedThisWeek,
      goalsCompleted,
      taskCompletionRate,
      mostProductiveTimes: productiveArray
    });
  } catch (error) {
    console.error("Weekly Analytics Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch weekly analytics" });
  }
};
