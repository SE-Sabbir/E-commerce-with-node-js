const express = require('express')
const authApi = require('./api/auth')
const route = express.Router()

route.use('/auth' , authApi)

module.exports = route