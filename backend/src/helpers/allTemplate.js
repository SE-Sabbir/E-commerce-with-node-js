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

// ----------------------------order checkout invoce----------------------------
const orderInvoice = (customerName , customerEmail , customerPhone , customerAddress , city , customerOrderId , cartItems , checkoutSum , deliveryCharge , discount , totalPrice)=>{
 const productRows = cartItems.map(item => `
    <tr>
      <td>${item.productId?.title || "Product"}</td>
      <td align="center">${item.qty}</td>
      <td align="right">৳ ${item.productId?.discountPrice || 0}</td>
      <td align="right">৳ ${(item.productId?.discountPrice || 0) * item.qty}</td>
    </tr>
  `).join("")

return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Order Invoice</title>
</head>
<body style="margin:0; padding:0; background:#f4f6f8; font-family: Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:20px 0;">
        
        <!-- Invoice Container -->
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:6px; overflow:hidden;">
          
          <!-- Header -->
          <tr>
            <td style="background:#0f9d58; color:#ffffff; padding:20px;">
              <h2 style="margin:0;">🛒 Your Order Invoice</h2>
              <p style="margin:5px 0 0;">Thank you for your purchase!</p>
            </td>
          </tr>

          <!-- Customer Info -->
          <tr>
            <td style="padding:20px;">
              <h3 style="margin:0 0 10px;">Billing Details</h3>
              <p style="margin:4px 0;"><strong>Name:</strong> ${customerName}</p>
              <p style="margin:4px 0;"><strong>Email:</strong> ${customerEmail}</p>
              <p style="margin:4px 0;"><strong>Phone:</strong> ${customerPhone}</p>
              <p style="margin:4px 0;"><strong>Address:</strong> ${customerAddress},${city}</p>
              <p style="margin:4px 0;"><strong>Order Date:</strong> ${new Date().toDateString()}</p>
              <p style="margin:4px 0;"><strong>Order ID:</strong> ${customerOrderId}</p>
              <p><strong>Payment Status:</strong> Cash on Delivery</p>
            </td>
          </tr>

          <!-- Product Table -->
          <tr>
            <td style="padding:0 20px 20px;">
              <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;">
                <thead>
                  <tr style="background:#f0f0f0;">
                    <th align="left">Product</th>
                    <th align="center">Qty</th>
                    <th align="right">Price</th>
                    <th align="right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <!-- Repeat this row for each product -->
                  ${productRows}
                </tbody>
              </table>
            </td>
          </tr>

          <!-- Price Summary -->
          <tr>
            <td style="padding:0 20px 20px;">
              <table width="100%" cellpadding="6">
                <tr>
                  <td align="right">Subtotal:</td>
                  <td align="right">৳ ${checkoutSum}</td>
                </tr>
                <tr>
                  <td align="right">Delivery Charge:</td>
                  <td align="right">৳ ${deliveryCharge}</td>
                </tr>
                <tr>
                  <td align="right">Discount:</td>
                  <td align="right">- ৳ ${discount}</td>
                </tr>
                <tr>
                  <td align="right"><strong>Total Payable:</strong></td>
                  <td align="right"><strong>৳ ${totalPrice}</strong></td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f9f9f9; padding:15px; text-align:center; font-size:13px;">
              <p style="margin:0;">If you have any questions, contact us at</p>
              <p style="margin:4px 0;"><strong>E-commerce@gmail.com</strong></p>
              <p style="margin:8px 0 0;">© ${new Date().getFullYear()} Mern Ecommerce. All rights reserved.</p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
 `
}

module.exports = {otpTemplate , orderInvoice}