const { generateOrderId } = require("../helpers/allGenarator")
const { emailRegex } = require("../helpers/allRegex")
const { orderInvoice } = require("../helpers/allTemplate")
const sendMail = require("../helpers/sendMail")
const cartModel = require("../models/cartModel")
const cuponModel = require("../models/cuponModel")
const orderModel = require("../models/orderModel")

// ---------------------------------checkout controller--------------------------------
const checkout_controller = async(req , res)=>{
    try{
        const {customerName , customerPhone, customerEmail , customerAddress , city, comment, cupon, cartId} = req.body
        if(!customerName || !customerPhone || !customerEmail || !customerAddress || !city || !cartId) return res.status(404).send('All fields required')
        
        if(!emailRegex.test(customerEmail)) return res.status(401).send('This email is not valid')
        
        let cuponData = null
        if(cupon){
            cuponData = await cuponModel.findOne({cuponName:cupon})
            if(!cuponData) return res.status(401).send('cupon is not valid')
        }
        // -----delivery charge according the district
        let deliveryCharge = 80
        if(city !== 'Dhaka') deliveryCharge = 120
        // -----checkout Price with delivery charge
        const existProductCart = await cartModel.findOne({_id:cartId}).populate({path:'cartItem.productId' , select:'title thumbnail discountPrice'})
        const checkoutSum = existProductCart.cartItem.reduce((hate, nextValue)=>{
            return hate + (nextValue.productId.discountPrice*nextValue.qty)
        },0)
        console.log(checkoutSum)
        const discount = cuponData?.discountPrice || 0
        const totalPrice = (checkoutSum+deliveryCharge)-discount
        console.log(totalPrice)

        // -----send purchase invoce to email
        const customerOrderId = generateOrderId()
        const cartItems = existProductCart.cartItem
        sendMail(customerEmail , 'Order Invoice' , orderInvoice(customerName ,customerEmail , customerPhone , customerAddress , city , customerOrderId , cartItems , checkoutSum , deliveryCharge , discount , totalPrice) )
        
        // -----save to db
        await new orderModel({
            customerName,
            customerEmail,
            customerPhone,
            customerAddress,
            city,
            comment,
            customerOrderId,
            productPrice:checkoutSum,
            discountPrice:discount,
            totalPrice,
            productInfo:existProductCart
        }).save()

        res.status(200).json({productInfo:existProductCart , productPrice:checkoutSum , deliveryCharge , cuponDiscount:discount , totalPrice})
    }
    catch(err){
        console.log(err)
        res.status(500).send(`Internal Server Error ${err}`)
    }
}

module.exports = {checkout_controller}