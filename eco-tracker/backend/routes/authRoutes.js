const express = require("express");
const router = express.Router();

// ✅ import BOTH register + login
const { register, login } = require("../controllers/authController");

// existing
router.post("/register", register);

// ✅ NEW login route
router.post("/login", login);

module.exports = router;