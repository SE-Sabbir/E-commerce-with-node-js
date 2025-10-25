// -----------------Number Otp generator---------------
function generateNumOTP(length = 6) {
  const digits = "0123456789";
  let otp = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * digits.length);
    otp += digits[randomIndex];
  }
  return otp;
}

// -----------------expire Otp Time---------------------
const otpExpireTime =()=>{
  // Get current time
const now = new Date();

// Add 3 minutes
const expireTime = new Date(now.getTime() + 3 * 60 * 1000);
return expireTime.toLocaleTimeString();

}

module.exports = {generateNumOTP , otpExpireTime}
