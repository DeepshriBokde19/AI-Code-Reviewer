
// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: (process.env.EMAIL_PASS || "").replace(/\s/g, ""),
//   },
// });

// const sendOTP = async (email, otp) => {
//   try {
//     const info = await transporter.sendMail({
//       from: `"CodeLens" <${process.env.EMAIL_USER}>`,
//       to: email,
//       subject: "CodeLens - Password Reset OTP",
//       html: `
//         <h2>Password Reset</h2>
//         <p>Your OTP for password reset is:</p>
//         <h1>${otp}</h1>
//         <p>This OTP is valid for 5 minutes.</p>
//         <p>Please do not share this OTP with anyone.</p>
//       `,
//     });

//     console.log("OTP Email Sent:", info.messageId);
//     return info;
//   } catch (error) {
//     console.error("Gmail SMTP Error:", error);
//     throw error;
//   }
// };

// module.exports = sendOTP;










const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendOTP = async (email, otp) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "CodeLens <onboarding@resend.dev>",
      to: email,
      subject: "CodeLens - Password Reset OTP",
      html: `
        <h2>Password Reset</h2>
        <p>Your OTP for password reset is:</p>
        <h1>${otp}</h1>
        <p>This OTP is valid for 5 minutes.</p>
        <p>Please do not share this OTP with anyone.</p>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      throw new Error(error.message);
    }

    console.log("OTP Email Sent:", data.id);
    return data;

  } catch (error) {
    console.error("Email Error:", error);
    throw error;
  }
};

module.exports = sendOTP;
