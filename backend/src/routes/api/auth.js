const express = require('express')
const { register_controller, verify_otp, resend_otp, login_controller } = require('../../controllers/authController')

const authApi = express.Router()

authApi.post('/register' , register_controller)
authApi.post('/verifyotp' , verify_otp)
authApi.post('/resendotp' , resend_otp)
authApi.post('/login' , login_controller)


module.exports = authApi