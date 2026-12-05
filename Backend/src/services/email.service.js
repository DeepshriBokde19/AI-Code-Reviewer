
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },

    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 20000,

    pool: true,
    maxConnections: 2,
    maxMessages: 50
});

const sendOTP = async (email, otp) => {
    try {
        const startTime = Date.now();

        const info = await transporter.sendMail({
            from: `"CodeLens" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "CodeLens - Password Reset OTP",

            html: `
                <div style="font-family: Arial; padding: 20px;">
                    <h2>CodeLens Password Reset</h2>
                    <p>Your password reset OTP is:</p>

                    <h1 style="color: #16a34a; letter-spacing: 5px;">
                        ${otp}
                    </h1>

                    <p>This OTP is valid for 5 minutes.</p>
                    <p>Do not share this OTP with anyone.</p>
                </div>
            `
        });

        console.log("OTP Email Sent:", info.messageId);
        console.log("Email Sending Time:", Date.now() - startTime, "ms");

        return info;

    } catch (error) {
        console.error("OTP Email Error:", error.message);
        throw error;
    }
};

module.exports = sendOTP;
