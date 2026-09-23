const express = require('express')
const multer = require('multer')
const { add_category, update_category_status, get_all_category, delete_category } = require('../../controllers/category')
const jwtVerification = require('../../middlewares/jwtVerification')
const checkRole = require('../../middlewares/checkRole')
const upload = multer({ dest: 'uploads/' })
const categoryApi = express.Router()

categoryApi.post('/add-category',upload.single('categoryImage') , add_category)
categoryApi.get('/all-category', get_all_category)
// categoryApi.get('/all-category' ,jwtVerification ,checkRole(['admin', 'staff']), get_all_category)
categoryApi.post('/update-category-status' ,jwtVerification, update_category_status)
categoryApi.delete('/delete-category' ,jwtVerification, delete_category)

module.exports = categoryApi