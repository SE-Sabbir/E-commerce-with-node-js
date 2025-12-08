const express = require('express')
const { add_cuponController, update_cuponController } = require('../../controllers/cuponController')
const cuponApi = express.Router()

cuponApi.post('/add-cupon' , add_cuponController)
cuponApi.patch('/update-cupon' , update_cuponController)

module.exports = cuponApi