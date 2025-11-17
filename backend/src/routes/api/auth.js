const express = require('express')
const { register_controller, verify_otp, resend_otp, login_controller, update_profile, reset_password, get_all_StaffList, delete_StaffList } = require('../../controllers/authController')
const multer  = require('multer')
const jwtVerification = require('../../middlewares/jwtVerification')
const upload = multer({ dest: 'uploads/' })
const authApi = express.Router()

authApi.get('/all-staff-list' , get_all_StaffList)
authApi.delete('/delete-staff/:id' , delete_StaffList)
authApi.post('/register' , register_controller)
authApi.post('/verifyotp' , verify_otp)
authApi.post('/resendotp' , resend_otp)
authApi.post('/resetpassword' ,jwtVerification, reset_password)
authApi.post('/login' , login_controller)
authApi.post('/updateprofile', jwtVerification,upload.single('avatar'), update_profile)


module.exports = authApi