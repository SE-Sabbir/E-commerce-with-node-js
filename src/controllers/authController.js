const { emailRegex, passwordRegex } = require("../helpers/allRegex")
const { otpTemplate } = require("../helpers/allTemplate")
const { generateNumOTP, otpExpireTime } = require("../helpers/allGenarator")
const sendMail = require("../helpers/sendMail")
const bcrypt = require('bcrypt');
const authModel = require("../models/authModel");
// ------------------------register controller------------------------
const register_controller = async (req , res)=>{
    try{
        // _______getting info from body_________
        const {userName , email , phone , password , address} = req.body
        // _______input validation_________
        if(!userName || !email || !phone || !password || !address) return res.status(404).send('All field required')
            if(!emailRegex.test(email)) return res.status(401).send('email is not valid')
            if(password.length < 6 || password.length > 12) return res.status(401).send('password choose between 6 to 12 letters')
            if(!passwordRegex.test(password)) return res.status(401).send('Please enter a Strong Password')
        const sendOtp = generateNumOTP()
        sendMail(email , 'Verify OTP' , otpTemplate(userName , sendOtp) )
        
        const hasPassword = await bcrypt.hash(password, 10);
        // _______ save to mongodb_________
        await new authModel({
            userName,
            email,
            phone,
            password:hasPassword,
            address,
            otp:sendOtp,
            expireOtpTime:otpExpireTime()
        }).save()
        res.status(200).send("Registration succesful")
    }
    catch(err){
        console.log(err)
        res.status(500).send('Internal server error')
    }
}
module.exports = register_controller