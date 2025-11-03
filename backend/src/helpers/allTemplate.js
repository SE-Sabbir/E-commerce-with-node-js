// ----------------------email otp template--------------------
const otpTemplate =(userName , randomOtp)=>{
    return `<!DOCTYPE html>
<html lang="en" style="margin: 0; padding: 0">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Email Verification - {{site_name}}</title>
    <style>
      body {
        background-color: #c2e4ecff;
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        margin: 0;
        padding: 0;
      }
      .email-container {
        max-width: 520px;
        margin: 40px auto;
        background-color: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
      }
      .header {
        background: #2e7d32;
        color: #fff;
        text-align: center;
        padding: 25px 10px;
        font-size: 22px;
        font-weight: 600;
        letter-spacing: 0.5px;
      }
      .content {
        padding: 30px 25px;
        text-align: center;
        color: #333;
      }
      .content p {
        font-size: 15px;
        line-height: 1.6;
        margin-bottom: 25px;
        color: #444;
      }
      .otp-box {
        display: inline-block;
        background-color: #e8f5e9;
        color: #2e7d32;
        padding: 12px 28px;
        border-radius: 8px;
        font-size: 26px;
        font-weight: bold;
        letter-spacing: 5px;
        margin-bottom: 25px;
      }
      .verify-btn {
        display: inline-block;
        background-color: #43a047;
        color: #fff !important;
        text-decoration: none;
        padding: 12px 30px;
        border-radius: 6px;
        font-weight: 600;
        font-size: 16px;
        letter-spacing: 0.5px;
        transition: background-color 0.3s ease;
      }
      .verify-btn:hover {
        background-color: #388e3c;
      }
      .footer {
        text-align: center;
        font-size: 12px;
        color: #777;
        padding: 18px 10px;
        border-top: 1px solid #eee;
        background-color: #fafafa;
      }
      @media (max-width: 600px) {
        .email-container {
          margin: 20px;
        }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="header">Verify Your Email</div>
      <div class="content">
        <p>
          Hi <strong>${userName}</strong>,<br />
          Thank you for creating an account with
          <strong>Mern E-commerce.com</strong>!  
          Please verify your email to complete your registration.
        </p>

        <div class="otp-box">${randomOtp}</div>

        <p>
          Click the button below to verify your email or enter the OTP code on
          the verification page.  
          <br /><br />
          <a href=${'http://localhost:5173/OtpVerification'} class="verify-btn">Verify Email</a>
        </p>

        <p style="margin-top: 25px; color: #666;">
          This code will expire in <strong>10 minutes</strong>.  
          If you didn’t request this, please ignore this email.
        </p>
      </div>

      <div class="footer">
        &copy; ${new Date().getFullYear()} Mern E-commerce. All rights reserved.<br />
        Need help? 
        <a href="{{support_url}}" style="color: #43a047; text-decoration: none;">Contact Support</a>
      </div>
    </div>
  </body>
</html>`
}


module.exports = {otpTemplate}