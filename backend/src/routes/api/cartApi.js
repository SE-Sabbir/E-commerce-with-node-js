const express = require('express')
const { add_to_cart } = require('../../controllers/cartController')
const cartApi = express.Router()

cartApi.post('/add-to-cart' , add_to_cart)


module.exports = cartApi