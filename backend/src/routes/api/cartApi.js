const express = require('express')
const { add_to_cart, delete_cart, get_cart } = require('../../controllers/cartController')
const cartApi = express.Router()

cartApi.post('/add-to-cart' , add_to_cart)
cartApi.delete('/delete-cart' , delete_cart)
cartApi.get('/get-cart' , get_cart)


module.exports = cartApi