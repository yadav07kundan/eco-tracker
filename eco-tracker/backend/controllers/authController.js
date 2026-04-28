const User = require("../models/User");

// ✅ REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const newUser = new User({
      name,
      email,
      password
    });

    const savedUser = await newUser.save();

    // return full user
    res.status(201).json(savedUser);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ LOGIN (NEW)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // simple password check
    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // success
    res.status(200).json({
      message: "Login successful",
      userId: user._id,
      name: user.name,
      points: user.points
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};