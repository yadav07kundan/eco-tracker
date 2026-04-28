const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
const authRoutes = require("./routes/authRoutes");
const habitRoutes = require("./routes/habitRoutes");

// 🆕 ADD THIS LINE
const userRoutes = require("./routes/userRoutes");

// existing routes
app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);

// 🆕 ADD THIS LINE
app.use("/api/users", userRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/eco-tracker")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});