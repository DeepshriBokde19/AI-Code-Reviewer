
const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

// Signup API
router.post("/signup", authController.signup);

// Login API
router.post("/login", authController.login);

// Forgot Password API
router.post("/forgot-password", authController.forgotPassword);

// Verify OTP API
router.post("/verify-otp", authController.verifyOTP);

// Reset Password API
router.post("/reset-password", authController.resetPassword);

// Protected Profile API
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "You are authorized!",
        userId: req.user.userId
    });
});

module.exports = router;
