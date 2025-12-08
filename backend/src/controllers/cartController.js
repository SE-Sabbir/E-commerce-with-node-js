const cartModel = require("../models/cartModel")
const productModel = require("../models/productModel")

// ---------------------------add to cart controller-----------------------------
const add_to_cart = async(req , res)=>{
    try{
        const{creatorId , cartItem} = req.body 
        if(!creatorId || !cartItem) return res.status(404).send('creator id and cartItem required')
        const exisistcart = await cartModel.findOne({creatorId}) //---find from db with userId

        //--------if find from db then 
        if(exisistcart){
            cartItem.map((item)=>{
                const exisistproduct = exisistcart.cartItem.find(
                    (dbcart)=> dbcart.productId == item.productId && dbcart.varient == item.varient  //--- check db product Id and new add product Id match
                )
                if(exisistproduct){
                    console.log('kaj hocca')
                    exisistproduct.qty += 1  //--- if found exisisproduct then incease qty number +1
                }
                else{
                    console.log('kaj hocca na')
                    exisistcart.cartItem.push(item)   //---product id not match then add to new item on cartItem
                }
            })
            await exisistcart.save()   //---cart item save to db
            return res.status(200).send('updated product cart')
        }

        // -------if not find then direct save to db
        await new cartModel({
            creatorId,
            cartItem
        }).save()   //--- cartItem save to db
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
            {creatorId},{$pull:{cartItem:{_id:productId}}}  //---find by userId and delete item from cartItem with id
        )
        res.status(200).send('cart item delete success')
    }
    catch(err){
        res.status(500).send(`Internal Server Error ${err}`)
    }
}

// ---------------------------get cart item controller-----------------------------
const get_cart = async(req , res)=>{
    try{
        const{creatorId} = req.body
        // ---find product with userId and populate them with select
        const exisistcartdata = await cartModel.findOne({creatorId}).populate({path:'cartItem.productId' , select:'title thumbnail discountPrice'})
        
        // ---cart product price calculate with reduce
        const sum = exisistcartdata.cartItem.reduce((hate , nextNo)=>{
            return hate + (nextNo.productId.discountPrice * nextNo.qty)  //---total qty price sum
        },0)
        res.status(200).send({cartItem:exisistcartdata , total:sum})
    }
    catch(err){
        console.log(err)
        res.status(500).send(`Internal Server Error ${err}`)
    }
}


module.exports = {add_to_cart , delete_cart , get_cart}