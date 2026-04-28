const express = require("express");
const router = express.Router();

// ✅ IMPORT BOTH FUNCTIONS
const { addHabit, getHabits } = require("../controllers/habitController");

router.post("/add", addHabit);

// ✅ THIS LINE NEEDS getHabits FUNCTION
router.get("/:userId", getHabits);

module.exports = router;