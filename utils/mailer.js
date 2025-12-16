const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // false for port 587
    auth: {
        user: process.env.EMAIL_USER, // Your numeric Brevo login ID
        pass: process.env.EMAIL_PASS, // Your Brevo SMTP key
    },
    connectionTimeout: 10000, // 10 seconds
});

// Verification function to check credentials on server start
transporter.verify(function (error, success) {
    if (error) {
        console.error("----------------------------------------");
        console.error("🔴 ERROR: Mailer connection failed!");
        console.error(error);
        console.error("----------------------------------------");
    } else {
        console.log("✅ SUCCESS: Mailer is configured correctly and ready to send emails.");
    }
});

/**
 * Sends an email using a non-blocking callback to prevent server hanging.
 * @param {string} to - The recipient's email address.
 * @param {string} subject - The subject line of the email.
 * @param {string} html - The HTML content of the email.
 */
const sendEmail = (to, subject, html) => {
    const mailOptions = {
        from: `"HotelBooking" <bloodysweet8668@gmail.com>`, // Your verified sender email
        to: to,
        subject: subject,
        html: html,
    };

    // This callback sends the email in the background without waiting.
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.error(`Error sending email to ${to}:`, error);
        }
        console.log(`Email sent successfully to ${to}: ${info.response}`);
    });
};

module.exports = sendEmail;