import nodemailer from "nodemailer";

// ----------------------
// Brevo SMTP Configuration
// ----------------------
const EMAIL_HOST = process.env.EMAIL_HOST;
const EMAIL_PORT = process.env.EMAIL_PORT;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

// ----------------------
// Create transporter
// ----------------------
const transporter = nodemailer.createTransport({
  host: EMAIL_HOST,
  port: EMAIL_PORT,
  secure: false, // false for port 587, true for 465
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

// ----------------------
// Mail options
// ----------------------
const mailOptions = {
  from: `"Hotel Booking Test" <${EMAIL_USER}>`, // Verified sender email
  to: "your_personal_email@example.com",        // Replace with your email to test
  subject: "Brevo SMTP Test",
  text: "✅ Brevo SMTP connection successful!",
};

// ----------------------
// Send mail
// ----------------------
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("❌ Mail error:", err);
  } else {
    console.log("✅ Mail sent:", info.response);
  }
});
