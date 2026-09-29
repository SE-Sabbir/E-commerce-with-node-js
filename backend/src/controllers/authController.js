const { emailRegex, passwordRegex } = require("../helpers/allRegex")
const { otpTemplate } = require("../helpers/allTemplate")
const { generateNumOTP, otpExpireTime } = require("../helpers/allGenarator")
const sendMail = require("../helpers/sendMail")
const bcrypt = require('bcrypt');
const authModel = require("../models/authModel");
var jwt = require('jsonwebtoken');
const cloudinary = require('cloudinary').v2
const fs = require('fs')
// -----Cloudinary Configuration----
    cloudinary.config({ 
        cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
    // ------------------------register controller------------------------
    const register_controller = async (req , res)=>{
    try{
        // _______getting info from body_________
        const {userName , email , phone , password , confirmPassword} = req.body
        console.log(req.body)
        // _______input validation_________
        if(!userName || !email || !phone || !password || !confirmPassword) return res.status(404).json({message:'All field required'})
            if(!emailRegex.test(email)) return res.status(401).json({message:'email is not valid'})
            const exisistuser = await authModel.findOne({email})
            if(exisistuser) return res.status(401).json({message:'This email is already registered Please login'})
            if(phone.length !== 11) return res.status(401).json({message:'phone number is not valid'})
            if(password.length < 6 || password.length > 12) return res.status(401).json({message:'password choose between 6 to 12 letters'})
            if(!passwordRegex.test(password)) return res.status(401).json({message:'Please enter a Strong Password'})
            if(password !== confirmPassword) return res.status(401).json({message:'Password and Confirm Password do not match'})

        // _______generate otp and send to email_________
        const sendOtp = generateNumOTP()
        await sendMail(email , 'Verify OTP' , otpTemplate(userName , sendOtp) )
        
        const hasPassword = await bcrypt.hash(password, 10);
        // _______ save to mongodb_________
        await new authModel({
            userName,
            email,
            phone,
            password:hasPassword,
            otp:sendOtp,
            expireOtpTime:otpExpireTime()
        }).save()
        res.status(200).json({message:`Registration succesfull and OTP send to ${email}`})
    }
    catch(err){
        res.status(500).json({message:'Internal server error'})
    }
}
// ----------------------Verify OTP Controller---------------------------
const verify_otp = async (req , res)=>{
    try{
    const {otp} = req.body
    const currentTime = new Date().toLocaleTimeString()

    if(!otp) return res.status(404).json({message:'otp is required'})
    const exisistOtp = await authModel.findOne({otp})

    if(!exisistOtp) return res.status(401).json({message:'OTP is not valid'})
    if( currentTime > exisistOtp.expireOtpTime) return res.status(401).json({message:'OTP time expired'})
    
        exisistOtp.otp = null
        exisistOtp.expireOtpTime = null
        exisistOtp.isverified = true

        await exisistOtp.save()

    
    
    res.status(200).json({message:'Verification Successful'})
    }
    catch(err){
        res.status(500).json({message:'Internal server error'})
    }
}
// -------------------------Resend Otp verification-------------------------------
const resend_otp = async (req , res)=>{
    try{
        const {email} = req.body
        console.log(req.body)
        if(!emailRegex.test(email)) return res.status(401).json({message:'email is not valid'})

        const exisistuser = await authModel.findOne({email})
        if(!exisistuser) return res.status(401).json({message:'User not find Please Register first'})

        const otp = generateNumOTP()
        const expireTime = otpExpireTime()

        exisistuser.otp = otp
        exisistuser.expireOtpTime = expireTime
        await exisistuser.save()

        await sendMail(email , 'Resend Verify OTP' , otpTemplate(exisistuser.userName , otp) )

        res.status(200).json({message:'Resend otp send succesfull'})
            // res.status(200).send('Resend otp send succesful')

    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}
// ------------------------Reset Password Controller------------------
const reset_password = async (req , res)=>{
    try{
        const {newpassword , confirmpassword} = req.body
        const {email} = req.user
        if(!newpassword || !confirmpassword) return res.status(404).json({message:'All fields required'})
        if(newpassword.length < 6 || newpassword.length > 12) return res.status(401).json({message:'password choose between 6 to 12 letters'})
        if(newpassword !== confirmpassword) return res.status(401).json({message:'Password and Confirm Password not match'})
        if(!passwordRegex.test(newpassword)) return res.status(401).json({message:'Please enter a Strong Password'})

        const hasPassword = await bcrypt.hash(newpassword, 10);

        await authModel.findOneAndUpdate({email},{password:hasPassword})
        
        res.status(200).json({message:'Password Reset Successfull'})
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}
// ------------------------Login Controller---------------------------
const login_controller = async (req , res)=>{
    try{
        const {email , password} = req.body || req.query

        if(!emailRegex.test(email)) return res.status(400).json({message:'email is not valid'})
        if(!passwordRegex.test(password)) return res.status(400).json({message:'Password is not valid'})
        const exisistUser = await authModel.findOne({email})
        if(!exisistUser) return res.status(401).json({message:'User not registered'})

         const match = await bcrypt.compare(password, exisistUser.password);
         if(match == false) return res.status(401).json({message:'Wrong password'})

        // ---------jwt token------
            const token = jwt.sign({
            email:exisistUser.email,
            userRole:exisistUser.userRole
            },
            process.env.jwt_secret,
            { expiresIn: '1h' });

            const userInfo = {
                userId:exisistUser._id,
                userName:exisistUser.userName,
                email:exisistUser.email,
                phone:exisistUser.phone,
                address:exisistUser.address,
                avatar:exisistUser.avatar
            }

            res.status(200).json({userInfo:userInfo ,accessToken:token})
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}
// -----------------------update profile-------------------------
const update_profile =async (req ,res)=>{
    try{
        const {userName , email , newemail , phone , newpassword , avatar , address} = req.body

        if(newpassword.length < 6 || newpassword.length > 12) return res.status(401).json({message:'password choose between 6 to 12 letters'})
        if(!passwordRegex.test(newpassword)) return res.status(401).json({message:'Please enter a Strong Password'})
        const hasPassword = await bcrypt.hash(newpassword, 10);
        const exisistUser = await authModel.findOne({email})
        if(userName) exisistUser.userName = userName
        if(newemail) exisistUser.email = newemail
        if(phone) exisistUser.phone = phone
        if(newpassword) exisistUser.password = hasPassword
        if(address) exisistUser.address = address
        if(req.file.path) {
            // Upload an image
            const uploadResult = await cloudinary.uploader
            .upload(
                req.file.path, {
                    public_id: 'shoes',
                }
            )
            .catch((error) => {
                console.log(error);
            });
            
            console.log(uploadResult.url);
    
        }

        await exisistUser.save()
        fs.unlink(req.file.path , (err)=>{if(err)console.log(err)}) 

        res.status(200).send(exisistUser)
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:`Internal Server Error ${err}`})
    }
}
    // ------------------------Make Staff to Admin controller------------------------
    const make_admin = async(req ,res)=>{
        try{
            const {staffId} = req.body
            await authModel.findByIdAndUpdate(staffId , {userRole:'admin'})
            res.status(200).json({message:'Staff to Admin make successfull'})
        }
        catch(err){
            res.status(500).json({message:`Internal Server Error ${err}`})
        }
    }
    // ------------------------Get User list controller------------------------
    const get_allUserList = async(req , res)=>{
        try{
            const allUserList = await authModel.find({userRole:'user'})
            res.status(200).json({users:allUserList})
        }
        catch(err){
            res.status(500).json({message:`Internal Server Error ${err}`})
        }
    }

    // ------------------------Find user list controller------------------------
    const find_user = async (req , res)=>{
        try{
            const {findusername} = req.body
            if(!findusername) return res.status(401).json({message:'find user name required '})
            const findresult = await authModel.find({userName:findusername})
            if(findresult == '') return res.status(401).json({message:'user not found'})
            res.status(200).json({user:findresult})
        }
        catch(err){
            res.status(500).json({message:`Internal Server Error ${err}`})
        }
    }
    // ------------------------Get Admin and Staff list controller------------------------
    const get_all_StaffList = async (req , res) =>{
        try{
            const allAdminStaffList = await authModel.find()
            res.status(200).json({staff:allAdminStaffList})
        }
        catch(err){
            res.status(500).json({message:`Internal Server Error ${err}`})
        }
    }
    // ------------------------delete Staff controller------------------------
    const delete_StaffList = async (req , res) =>{
        try{
            const {id} = req.params

            await authModel.findByIdAndDelete({_id:id});
            // await authModel.findOneAndDelete({email})
            console.log('delete done')
            res.status(200).json({message:'Staff delete Successfull'})
        }
        catch(err){
            res.status(500).json({message:`Internal Server Error ${err}`})
        }
    }

module.exports = {register_controller , verify_otp , resend_otp ,reset_password , login_controller , update_profile , get_allUserList,get_all_StaffList, delete_StaffList,make_admin , find_user }