const mongoose = require('mongoose')

const cuponSchema = new mongoose.Schema({
    cuponName:{
        type:String,
        required:true
    },
    discountPrice:{
        type:Number,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model('cupon' , cuponSchema)