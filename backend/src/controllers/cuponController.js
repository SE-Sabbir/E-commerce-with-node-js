// ----------------------------------- add cupon controller--------------------------------

const cuponModel = require("../models/cuponModel")

const add_cuponController = async (req , res)=>{
    try{
        const {cuponName , discountPrice} = req.body //---getting data from client

        if(!cuponName || !discountPrice) return res.status(404).json({message:'All fields required'}) //---if input fields empty send message
        await new cuponModel({cuponName , discountPrice}).save() //---save data to db with cupon modelSchema
        res.status(200).json({message:'Cupon added successfull'}) //---send success message
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'}) //--- send error message
    }
}

// ----------------------------------- update cupon controller--------------------------------
const update_cuponController = async (req , res)=>{
    try{
        const {cuponId , cuponName , discountPrice} = req.body  //---getting data from client

        if(!cuponId) return res.status(404).json({message:'Cupon Id required'}) //---if cupon id empty then send message
        const existCupon = await cuponModel.findOne({_id:cuponId}) //--- find cupon from db with cupon id
        if(!existCupon) return res.status(404).json({message:'Cupon Not found on this id Number'}) //---if cupon not found in db send message
        if(cuponName) existCupon.cuponName = cuponName //---if want to changed the cupon name
        if(discountPrice) existCupon.discountPrice = discountPrice  //---if want to changed the discount price
        
        await existCupon.save() //---update and save to db
        res.status(200).json({message:'Cupon update successfull'}) //--- send success message
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'}) //---send error message
    }
}
// ----------------------------------- delete cupon controller--------------------------------
const delete_cuponController = async(req , res) =>{
    try{
        const {cuponId} = req.body  //---getting data from client

        if(!cuponId) return res.status(404).json({message:'Cupon Id required'}) //---if cupon empty then send message
        await cuponModel.findByIdAndDelete({_id:cuponId}) //---find by cupon id from db and delete matching data
        res.status(200).json({message:'Cupon deleted successfull'}) //---send success message
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})  //--- send error message
    }
}


module.exports = {add_cuponController , update_cuponController , delete_cuponController}