const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

const sendMail = async (mailTo, mailSub, mailTemplate) => {
  try {
    const data = await resend.emails.send({
      // Sender Name & Address
      from: 'MERN E-commerce <onboarding@resend.dev>', 
      
      // Dynamic Recipient Email from your controller
      to: mailTo, 
      
      // Dynamic Subject Line
      subject: mailSub, 
      
      // Custom HTML template (Order invoice, OTP template, etc.)
      html: mailTemplate, 
    });

    console.log("✅ Email sent successfully:", data.id);
    return data;
  } catch (error) {
    console.error("❌ Resend API Error:", error.message || error);
    throw error;
  }
};

module.exports = sendMail;