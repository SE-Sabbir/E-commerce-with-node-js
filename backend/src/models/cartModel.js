const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema({
    creatorId:{
        type:String,
        required:true
    },
    cartItem:[{
        productId:{
            type:mongoose.Schema.ObjectId,
            required:true,
            ref:'product'
        },
        varient:{
            type:String,
            required:true
        },
        qty:{
            type:Number,
            default:1
        }
    }]
})

module.exports = mongoose.model('cart' ,cartSchema)