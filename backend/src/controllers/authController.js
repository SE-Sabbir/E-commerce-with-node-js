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
        cloud_name: 'dxr5inpsy', 
        api_key: '288775511976338', 
        api_secret: 'eUJZp8lk54P0zf5mKM9WncCrWPw' // Click 'View API Keys' above to copy your API secret
    });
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
            
            const exisistuser = await authModel.findOne({email})
            if(exisistuser) return res.status(401).send('user already exisit')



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
        res.status(200).send(`Registration succesfull and OTP send to ${email}`)
    }
    catch(err){
        res.status(500).send('Internal server error')
    }
}
// ----------------------Verify OTP Controller---------------------------
const verify_otp = async (req , res)=>{
    try{
    const {otp} = req.body
    const currentTime = new Date().toLocaleTimeString()

    if(!otp) return res.status(404).send('otp is required')
    const exisistOtp = await authModel.findOne({otp})

    if(!exisistOtp) return res.status(401).send('otp is not valid')
    if( currentTime > exisistOtp.expireOtpTime) return res.status(401).send('otp time expired')
    
        exisistOtp.otp = null
        exisistOtp.expireOtpTime = null
        exisistOtp.isverified = true

        await exisistOtp.save()

    
    
    res.status(200).send('Verification Successful')
    }
    catch(err){
        res.status(500).send(err)
    }
}
// -------------------------Resend Otp verification-------------------------------
const resend_otp = async (req , res)=>{
    try{
        const {email} = req.body
        console.log(req.body)
        if(!emailRegex.test(email)) return res.status(401).send('email is not valid')

        const exisistuser = await authModel.findOne({email})
        if(!exisistuser) return res.status(401).send('User not find Please Register first')

        const otp = generateNumOTP()
        const expireTime = otpExpireTime()

        exisistuser.otp = otp
        exisistuser.expireOtpTime = expireTime
        await exisistuser.save()

        sendMail(email , 'Resend Verify OTP' , otpTemplate(exisistuser.userName , otp) )

        res.status(200).send('Resend otp send succesfull')
            // res.status(200).send('Resend otp send succesful')

    }
    catch(err){
        res.status(500).send('Internal Server Error')
    }
}
// ------------------------Reset Password Controller------------------
const reset_password = async (req , res)=>{
    try{
        const {newpassword , confirmpassword} = req.body
        const {email} = req.user
        if(!newpassword || !confirmpassword) return res.status(404).send('All fields required')
        if(newpassword.length < 6 || newpassword.length > 12) return res.status(401).send('password choose between 6 to 12 letters')
        if(newpassword !== confirmpassword) return res.status(401).send('Password and Confirm Password not match')
        if(!passwordRegex.test(newpassword)) return res.status(401).send('Please enter a Strong Password')

        const hasPassword = await bcrypt.hash(newpassword, 10);

        await authModel.findOneAndUpdate({email},{password:hasPassword})
        
        res.status(200).send('Password Reset Successfull')
    }
    catch(err){
        res.status(500).send('Internal Server Error')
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

        if(newpassword.length < 6 || newpassword.length > 12) return res.status(401).send('password choose between 6 to 12 letters')
        if(!passwordRegex.test(newpassword)) return res.status(401).send('Please enter a Strong Password')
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
        res.status(500).send(`Internal Server Error ${err}`)
    }
}
    // ------------------------Make Staff to Admin controller------------------------
    const make_admin = async(req ,res)=>{
        try{
            const {staffId} = req.body
            await authModel.findByIdAndUpdate(staffId , {userRole:'admin'})
            res.status(200).send('Staff to Admin make successfull')
        }
        catch(err){
            res.status(500).send(err)
        }
    }
    // ------------------------Get User list controller------------------------
    const get_allUserList = async(req , res)=>{
        try{
            const allUserList = await authModel.find({userRole:'user'})
            res.status(200).send(allUserList)
        }
        catch(err){
            res.status(500).send(err)
        }
    }

    // ------------------------Find user list controller------------------------
    const find_user = async (req , res)=>{
        try{
            const {findusername} = req.body
            if(!findusername) return res.status(401).send('find user name required ')
            const findresult = await authModel.find({userName:findusername})
            if(findresult == '') return res.status(401).send('user not found')
            res.status(200).send(findresult)
        }
        catch(err){
            res.status(500).send(err)
        }
    }
    // ------------------------Get Admin and Staff list controller------------------------
    const get_all_StaffList = async (req , res) =>{
        try{
            const allAdminStaffList = await authModel.find()
            res.status(200).send(allAdminStaffList)
        }
        catch(err){
            res.status(500).send('Internal Server Error')
        }
    }
    // ------------------------delete Staff controller------------------------
    const delete_StaffList = async (req , res) =>{
        try{
            const {id} = req.params

            await authModel.findByIdAndDelete({_id:id});
            // await authModel.findOneAndDelete({email})
            console.log('delete done')
            res.status(200).send('Staff delete Successfull')
        }
        catch(err){
            res.status(500).send('Internal Server Error')
        }
    }

module.exports = {register_controller , verify_otp , resend_otp ,reset_password , login_controller , update_profile , get_allUserList,get_all_StaffList, delete_StaffList,make_admin , find_user }