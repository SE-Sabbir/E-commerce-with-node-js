const express = require('express')
const { product_Controller, update_Status, delete_product, dashboard_product, public_product, review_product, get_single_product } = require('../../controllers/productController')
const productApi = express.Router()
const multer  = require('multer')
const jwtVerification = require('../../middlewares/jwtVerification')
const checkRole = require('../../middlewares/checkRole')
const upload = multer({ dest: 'uploads/' })

const uploadMiddleware = upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'subImages', maxCount: 8 }])
productApi.post('/add-product' , jwtVerification , checkRole(['admin' , 'staff']), uploadMiddleware, product_Controller)
productApi.post('/update-productstatus' , jwtVerification , checkRole(['admin']), update_Status)
productApi.delete('/delete-product' , jwtVerification , checkRole(['admin']), delete_product)
productApi.get('/dashboard-product' ,jwtVerification , checkRole(['admin' , 'staff']) , dashboard_product)
productApi.get('/public-product' , public_product)
productApi.get('/single-product/:slug' , get_single_product)
productApi.patch('/review-product' , review_product)

module.exports = productApi