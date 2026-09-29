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
        const {customerName , customerPhone, customerEmail , customerAddress , city, comment, cupon, cartId} = req.body || req.query
        if(!customerName || !customerPhone || !customerEmail || !customerAddress || !city || !cartId) return res.status(404).json({message:'All fields required'})
        
        if(!emailRegex.test(customerEmail)) return res.status(401).json({message:'Please provide a valid email address'})
        
        let cuponData = null
        if(cupon){
            cuponData = await cuponModel.findOne({cuponName:cupon})
            if(!cuponData) return res.status(401).json({message:'cupon is not valid'})
        }
        // -----delivery charge according the district
        let deliveryCharge = 80
        if(city !== 'Dhaka') deliveryCharge = 120
        // -----checkout Price with delivery charge
        const existProductCart = await cartModel.findOne({_id:cartId}).populate({path:'cartItem.productId' , select:'title thumbnail discountPrice'})
        const checkoutSum = existProductCart.cartItem.reduce((hate, nextValue)=>{
            return hate + (nextValue.productId.discountPrice*nextValue.qty)
        },0)
        // ----- sum total price
        const discount = cuponData?.discountPrice || 0
        const totalPrice = (checkoutSum+deliveryCharge)-discount

        // -----send purchase invoce to email
        const customerOrderId = generateOrderId()
        const cartItems = existProductCart.cartItem
        await sendMail(customerEmail , 'Order Invoice' , orderInvoice(customerName ,customerEmail , customerPhone , customerAddress , city , customerOrderId , cartItems , checkoutSum , deliveryCharge , discount , totalPrice) )
        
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
        // -----delete cart----------
        await cartModel.findByIdAndDelete({_id:cartId})
        // -----data send to frontend
        res.status(200).json({productInfo:existProductCart , orderId:customerOrderId , productPrice:checkoutSum , deliveryCharge , cuponDiscount:discount , totalPrice})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}

// ---------------------------------get all order controller--------------------------------
const get_allOrder = async(req , res)=>{
    try{
        const allOrder = await orderModel.find()
        res.status(200).json(allOrder)
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}

// ---------------------------------get single order controller--------------------------------
const get_singleOrder =async(req , res)=>{
    try{
        const {customerOrderId} = req.body || req.query
        if(!customerOrderId) return res.status(401).json({message:'required customer Order Id'})
        const existOrderList = await orderModel.findOne({customerOrderId})

        if(!existOrderList) return res.status(404).json({message:'Not found any Order'})
        res.status(200).json(existOrderList)
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}
// ---------------------------------track order controller--------------------------------
const get_orderStatus = async(req , res)=>{
    try{
        const {customerOrderId} = req.body || req.query
        if(!customerOrderId) return res.status(401).json({message:'required customer Order Id'})
        const existOrderList = await orderModel.findOne({customerOrderId})
        if(!existOrderList) return res.status(404).json({message:'Not found any Order'})
        res.status(200).json({orderId:existOrderList.customerOrderId , orderStatus:existOrderList.orderStatus})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message:'Internal Server Error'})
    }
}

module.exports = {checkout_controller , get_allOrder , get_singleOrder , get_orderStatus}