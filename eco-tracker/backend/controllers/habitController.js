const Habit = require("../models/Habit");
const User = require("../models/User");

// ✅ ADD HABIT (auto points logic)
exports.addHabit = async (req, res) => {
  try {
    const { userId, action } = req.body;

    // 🧠 Smart points mapping (UPDATED)
    const pointsMap = {
      "Used public transport": 10,
      "Saved water": 5,
      "Avoided plastic": 8,
      "Planted a tree": 15,
      "Used reusable bag": 6,
      "Saved electricity": 7,
      "Recycled waste": 9,
      "Used bicycle": 10,
      "Carpooled instead of driving alone": 12,
      "Used renewable energy": 15,
      "Reduced food waste": 7
    };

    // assign points
    const points = pointsMap[action] || 2;

    const newHabit = new Habit({
      userId,
      action,
      points
    });

    await newHabit.save();

    // ✅ Update user's total points
    await User.findByIdAndUpdate(userId, {
      $inc: { points: points }
    });

    res.status(200).json({
      message: "Habit added successfully",
      habit: newHabit
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ GET HABITS + TOTAL POINTS
exports.getHabits = async (req, res) => {
  try {
    const { userId } = req.params;

    // Get all habits of this user
    const habits = await Habit.find({ userId });

    // Get user's total points
    const user = await User.findById(userId);

    res.status(200).json({
      habits,
      totalPoints: user.points
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};