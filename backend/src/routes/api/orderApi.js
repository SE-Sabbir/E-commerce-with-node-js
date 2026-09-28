const express = require('express')
const { checkout_controller, get_allOrder, get_singleOrder, get_orderStatus} = require('../../controllers/orderController')
const orderApi = express.Router()

orderApi.post('/checkout' , checkout_controller)
orderApi.get('/get-all-order' , get_allOrder)
orderApi.get('/get-single-order' , get_singleOrder)
orderApi.get('/get-order-status' , get_orderStatus)

module.exports = orderApi