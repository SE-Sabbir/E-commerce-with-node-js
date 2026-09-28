const cartModel = require("../models/cartModel")
const productModel = require("../models/productModel")

// ---------------------------add to cart controller-----------------------------
const add_to_cart = async(req , res)=>{
    try{
        const{creatorId , cartItem , action} = req.body || req.query
        const exisistcart = await cartModel.findOne({creatorId}) //---find from db with userId

        //--------if find from db then 
        if(exisistcart){
            cartItem.map((item)=>{
                const exisistproduct = exisistcart.cartItem.find(
                    (dbcart)=> dbcart.productId == item.productId && dbcart.varient == item.varient  //--- check db product Id and new add product Id match
                )
                if(exisistproduct){
                    exisistproduct.qty += action === 'decrease' ? -1 : 1
                    if(exisistproduct.qty < 1) exisistproduct.qty = 1
                }
                else if(action !== 'decrease'){
                    exisistcart.cartItem.push(item)   //---product id not match then add to new item on cartItem
                }
            })
            await exisistcart.save()   //---cart item save to db
            return res.status(200).json({message:'updated product cart'})
        }

        // -------if not find then direct save to db
        await new cartModel({
            creatorId,
            cartItem
        }).save()   //--- cartItem save to db
        res.status(200).json({message:'add to cart success'})
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}

// ---------------------------delete cart item controller-----------------------------
const delete_cart = async(req , res)=>{
    try{
        const {creatorId , productId} = req.body
        if(!creatorId || !productId) return res.status(404).json({message:'creator id and product id required'})

        await cartModel.updateOne(
            {creatorId},{$pull:{cartItem:{_id:productId}}}  //---find by userId and delete item from cartItem with id
        )
        res.status(200).json({message:'cart item delete success'})
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}

// ---------------------------get cart item controller-----------------------------
const get_cart = async(req , res)=>{
    try{
        const creatorId = req.body?.creatorId || req.query?.creatorId
        if(!creatorId) return res.status(400).json({message:'creator id required'})
        // ---find product with userId and populate them with select
        const exisistcartdata = await cartModel.findOne({creatorId}).populate({path:'cartItem.productId' , select:'title thumbnail discountPrice'})
        if(!exisistcartdata) return res.status(200).json({cartItem:[] , total:0})  //---if not found then return empty array and total 0
        // ---cart product price calculate with reduce
        const sum = exisistcartdata.cartItem.reduce((hate , nextNo)=>{
            const price = nextNo.productId?.discountPrice || 0  //---if productId not found then return 0
            const qty = nextNo.qty || 0  //---if qty not found then return 0
            return hate + (price * qty)  //---total qty price sum
        },0)
        res.status(200).json({cartItem:exisistcartdata , total:sum})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}


module.exports = {add_to_cart , delete_cart , get_cart}