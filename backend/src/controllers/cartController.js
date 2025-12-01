const cartModel = require("../models/cartModel")
const productModel = require("../models/productModel")

// ---------------------------add to cart controller-----------------------------
const add_to_cart = async(req , res)=>{
    try{
        const{creatorId , productId , varient , qty} = req.body
        const exisitProduct = await cartModel.findOne({productId})
        if(exisitProduct){
            if(varient != exisitProduct.varient) exisitProduct.varient.push(varient[0])
                exisitProduct.qty = exisitProduct.qty + 1
                exisitProduct.save()
                return res.status(200).send('not match')
        }
        
        await new cartModel({
            creatorId,
            productId,
            varient,
            qty
        }).save()
        res.status(200).send('add to cart success')
    }
    catch(err){
        res.status(500).send(`Internal Server Error${err}`)
    }
}

module.exports = {add_to_cart}