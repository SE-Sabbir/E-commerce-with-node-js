const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema({
    creatorId:{
        type:String,
        required:true
    },
    productId:{
        type:mongoose.Schema.ObjectId,
        ref:'product',
        required:true
    },
    varient:[{
        varientName:{
            type:String,
            required:true
        }
    }],
    qty:{
        type:Number,
        required:true
    }
})

module.exports = mongoose.model('cart' ,cartSchema)