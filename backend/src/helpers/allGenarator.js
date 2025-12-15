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
// --------------- slug generator------------------------
const generateslug=(title)=> {
  if(!title) return "";

  return title
    .toString()                       // convert to string
    .toLowerCase()                  // lowercase for SEO
    .trim()
    .normalize("NFD")                 // normalize accents
    .replace(/[\u0300-\u036f]/g, "")  // remove diacritics
    .replace(/&/g, "-and-")           // replace & with "and"
    .replace(/[^a-zA-Z0-9]+/g, "-")   // replace non-alphanumeric with "-"
    .replace(/^-+|-+$/g, "")          // trim - from start/end
    .replace(/-+/g, "-");              // collapse multiple dashes
}

// -------------- SKU gererator------------------------
const generateSKU=(title = "")=> {
  const cleanPrefix = title
  .toString()
  .trim()
  .replace(/[^A-Za-z0-9]/g, "")
  .toUpperCase()
  .slice(0, 4); // max 4 letters
  const random = Math.floor(100000 + Math.random() * 900000); // 6-digit random number

  return cleanPrefix
    ? `${cleanPrefix}-${random}`
    : `SKU-${random}`;
}
// ---------------OrderId generator---------------------
const generateOrderId=()=> {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `ORD-${date}-${random}`
}



module.exports = {generateNumOTP , otpExpireTime , generateslug , generateSKU , generateOrderId}
