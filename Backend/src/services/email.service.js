
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendOTP = async (email, otp) => {
    try {
        const { data, error } = await resend.emails.send({
            from: "CodeLens <onboarding@resend.dev>",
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

        if (error) {
            console.error("Resend Email Error:", error);
            throw new Error(error.message);
        }

        console.log("OTP Email Sent:", data.id);
        return data;

    } catch (error) {
        console.error("OTP Email Error:", error.message);
        throw error;
    }
};

module.exports = sendOTP;
