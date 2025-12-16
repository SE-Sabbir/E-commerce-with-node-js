const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    customerName:{
        type:String,
        required:true
    },
    customerEmail:{
        type:String,
        required:true
    },
    customerPhone:{
        type:String,
        required:true
    },
    customerAddress:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    comment:{
        type:String,
        default:null
    },
    customerOrderId:{
        type:String,
        required:true
    },
    productPrice:{
        type:Number,
        required:true
    },
    discountPrice:{
        type:Number,
        required:true
    },
    totalPrice:{
        type:Number,
        required:true
    },
    productInfo:[{}]
})

module.exports = mongoose.model('order' , orderSchema)