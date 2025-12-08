const express = require('express')
const { add_cuponController } = require('../../controllers/cuponController')
const cuponApi = express.Router()

cuponApi.post('/add-cupon' , add_cuponController)

module.exports = cuponApi