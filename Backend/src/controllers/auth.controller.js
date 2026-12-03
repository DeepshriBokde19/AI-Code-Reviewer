
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendOTP = require("../services/email.service");

// ================= SIGNUP =================

module.exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Signup Error:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// ================= LOGIN =================


module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        // Email not found
        if (!user) {
            return res.status(401).json({
                message: "Email is not registered"
            });
        }

        // Password incorrect
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Incorrect password"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

// ================= FORGOT PASSWORD =================

module.exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Generate 6-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP before saving
        const hashedOTP = await bcrypt.hash(otp, 10);

        user.resetPasswordOTP = hashedOTP;

        // OTP expires after 5 minutes
        user.resetPasswordOTPExpiry = new Date(
            Date.now() + 5 * 60 * 1000
        );

        await user.save();

        // Send OTP to user's email
        await sendOTP(user.email, otp);

        return res.status(200).json({
            message: "OTP sent successfully to your email"
        });

    } catch (error) {
        console.error("Forgot Password Error:", error);

        return res.status(500).json({
            message: "Failed to send OTP"
        });
    }
};

// ================= VERIFY OTP =================

module.exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({
                message: "Email and OTP are required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user || !user.resetPasswordOTP) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        if (user.resetPasswordOTPExpiry < new Date()) {
            return res.status(400).json({
                message: "OTP has expired"
            });
        }

        const isMatch = await bcrypt.compare(
            otp,
            user.resetPasswordOTP
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        return res.status(200).json({
            message: "OTP verified successfully"
        });

    } catch (error) {
        console.error("Verify OTP Error:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

// ================= RESET PASSWORD =================

module.exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user || !user.resetPasswordOTP) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        if (user.resetPasswordOTPExpiry < new Date()) {
            return res.status(400).json({
                message: "OTP has expired"
            });
        }

        const isMatch = await bcrypt.compare(
            otp,
            user.resetPasswordOTP
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetPasswordOTP = null;
        user.resetPasswordOTPExpiry = null;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully"
        });

    } catch (error) {
        console.error("Reset Password Error:", error);

        return res.status(500).json({
            message: "Failed to reset password"
        });
    }
};
