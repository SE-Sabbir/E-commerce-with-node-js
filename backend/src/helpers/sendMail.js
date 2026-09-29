const nodemailer = require('nodemailer');

// _______Nodemailer Config________
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,               // 💡 Changed from 465 to 587
  secure: false,          // 💡 false for port 587 (uses STARTTLS)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // 16-character Google App Password
  },
  tls: {
    rejectUnauthorized: false, // Prevents self-signed cert blocking
  },
  connectionTimeout: 20000, // Extend timeout for Render server spin-ups
  greetingTimeout: 20000,
  socketTimeout: 20000,
});

// _______Send Mail_______
const sendMail = async (mailTo, mailSub, mailTemplate) => {
  try {
    const info = await transporter.sendMail({
      from: `"MERN E-commerce" <${process.env.EMAIL_USER}>`,
      to: mailTo,
      subject: mailSub,
      html: mailTemplate,
    });

    console.log("Message sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("Nodemailer error on Render:", error.message);
    throw error;
  }
};

module.exports = sendMail;