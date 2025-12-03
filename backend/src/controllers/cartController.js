const cartModel = require("../models/cartModel")
const productModel = require("../models/productModel")

// ---------------------------add to cart controller-----------------------------
const add_to_cart = async(req , res)=>{
    try{
        const{creatorId , cartItem} = req.body
        if(!creatorId || !cartItem) return res.status(404).send('creator id and cartItem required')
        const exisistcart = await cartModel.findOne({creatorId})

        if(exisistcart){
            cartItem.map((item)=>{
                const exisistproduct = exisistcart.cartItem.find(
                    (dbcart)=> dbcart.productId == item.productId
                )
                if(exisistproduct){
                    if(exisistproduct.varient == item.varient){
                        exisistproduct.qty += 1
                    }
                    else{
                        exisistcart.cartItem.push(item)
                    }
                }
                else{
                    exisistcart.cartItem.push(item)
                }
            })
            await exisistcart.save()
            return res.status(200).send('updated product cart')
        }

        await new cartModel({
            creatorId,
            cartItem
        }).save()
        res.status(200).send('add to cart success')
    }
    catch(err){
        res.status(500).send(`Internal Server Error${err}`)
    }
}

// ---------------------------delete cart item controller-----------------------------
const delete_cart = async(req , res)=>{
    try{
        const {creatorId , productId} = req.body
        if(!creatorId || !productId) return res.status(404).send('creator id and product id required')

        await cartModel.updateOne(
            {creatorId},{$pull:{cartItem:{_id:productId}}}
        )
        res.status(200).send('cart item delete success')
    }
    catch(err){
        res.status(500).send(`Internal Server Erro ${err}`)
    }
}


module.exports = {add_to_cart , delete_cart}