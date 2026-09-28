const express = require('express')
const { checkout_controller, get_allOrder, get_singleOrder, get_orderId } = require('../../controllers/orderController')
const orderApi = express.Router()

orderApi.post('/checkout' , checkout_controller)
orderApi.get('/get-all-order' , get_allOrder)
orderApi.get('/get-single-order' , get_singleOrder)
orderApi.get('/get-order-id' , get_orderId)

module.exports = orderApi