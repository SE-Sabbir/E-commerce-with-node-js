const express = require('express')
const authApi = require('./api/auth')
const categoryApi = require('./api/categoryApi')
const productApi = require('./api/productApi')
const cartApi = require('./api/cartApi')
const cuponApi = require('./api/cuponApi')
const route = express.Router()

route.use('/auth' , authApi)
route.use('/category' , categoryApi)
route.use('/product' , productApi)
route.use('/cart' , cartApi)
route.use('/cupon' , cuponApi)

module.exports = route