const express = require("express");
const router = express.Router();

const { register, login, verifyOtp } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.post("/verify-otp", verifyOtp);

router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route accessed 🔐",
    userId: req.user.id
  });
});

module.exports = router;