const nodemailer = require('nodemailer')

// _______nodemailer config________
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// _______send mail_______
const sendMail =async (mailTo , mailSub , mailTemplate)=>{
    const info = await transporter.sendMail({
        from: `"MERN E-commerce" <${process.env.EMAIL_USER}>`,
        to: mailTo,
        subject: mailSub,
        html: mailTemplate,
      });
      console.log("Message sent:", info.messageId);
}


module.exports = sendMail