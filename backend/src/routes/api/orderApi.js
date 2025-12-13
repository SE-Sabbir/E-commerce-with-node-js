const express = require('express')
const { checkout_controller } = require('../../controllers/orderController')
const orderApi = express.Router()

orderApi.post('/checkout' , checkout_controller)

module.exports = orderApi