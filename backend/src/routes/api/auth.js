const express = require('express')
const { register_controller, verify_otp, resend_otp, login_controller, update_profile, reset_password } = require('../../controllers/authController')
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })
const authApi = express.Router()

authApi.post('/register' , register_controller)
authApi.post('/verifyotp' , verify_otp)
authApi.post('/resendotp' , resend_otp)
authApi.post('/resetpassword' , reset_password)
authApi.post('/login' , login_controller)
authApi.post('/updateprofile' ,upload.single('avatar'), update_profile)


module.exports = authApi