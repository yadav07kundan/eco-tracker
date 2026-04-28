const User = require("../models/User");

// 🏆 Leaderboard
exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.find()
  .select("name points") // 👈 removes password & email
  .sort({ points: -1 });
    res.status(200).json(users);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};