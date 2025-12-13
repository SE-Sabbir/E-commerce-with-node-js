const { emailRegex } = require("../helpers/allRegex")
const cartModel = require("../models/cartModel")
const cuponModel = require("../models/cuponModel")

// ---------------------------------checkout controller--------------------------------
const checkout_controller = async(req , res)=>{
    try{
        const {name , phone, email, homeAddress, city, comment, cupon, cartId} = req.body
        if(!name || !phone || !email || !homeAddress || !city || !cartId) return res.status(404).send('All fields required')
        
        if(!emailRegex.test(email)) return res.status(401).send('This email is not valid')
        
        let cuponData = 0
        if(cupon){cuponData = await cuponModel.findOne({cuponName:cupon})}
        console.log(cuponData)
        if(!cupon) return res.status(401).send('cupon is not valid')
        // -----delivery charge according the district
        let deliveryCharge = 80
        if(city !== 'Dhaka') deliveryCharge = 120
        // -----checkout Price with delivery charge
        const existCartPrice = await cartModel.findOne({_id:cartId}).populate({path:'cartItem.productId' , select:'title thumbnail discountPrice'})
        const checkoutSum = existCartPrice.cartItem.reduce((hate, nextValue)=>{
            return hate + (nextValue.productId.discountPrice*nextValue.qty)
        },0)
        console.log(checkoutSum)
        const totalPrice = (checkoutSum+deliveryCharge)-cuponData.discountPrice
        console.log(totalPrice)
        res.status(200).send(existCartPrice)
    }
    catch(err){
        res.status(500).send(`Internal Server Error ${err}`)
    }
}

module.exports = {checkout_controller}