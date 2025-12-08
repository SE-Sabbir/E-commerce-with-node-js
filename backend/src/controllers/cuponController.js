// ----------------------------------- add cupon controller--------------------------------

const cuponModel = require("../models/cuponModel")

const add_cuponController = async (req , res)=>{
    try{
        const {cuponName , discountPrice} = req.body
        if(!cuponName || !discountPrice) return res.status(404).send('All fields required')

            await new cuponModel({cuponName , discountPrice}).save()
        res.status(200).send('cupon add successfull')
    }
    catch(err){
        res.status(500).send(`Internal Server Error ${err}`)
    }
}

// ----------------------------------- update cupon controller--------------------------------
const update_cuponController = async (req , res)=>{
    try{
        const {cuponId , cuponName , discountPrice} = req.body
        if(!cuponId) return res.status(404).send('Cupon Id required')

        const existCupon = await cuponModel.findOne({_id:cuponId})
        if(!existCupon) return res.status(404).send('Cupon Not found on this id Number')
        if(cuponName) existCupon.cuponName = cuponName
        if(discountPrice) existCupon.discountPrice = discountPrice
        
        await existCupon.save()
        res.status(200).send('cupon update successfull')
    }
    catch(err){
        console.log(err)
        res.status(500).send(`Internal Server Error ${err}`)
    }
}
module.exports = {add_cuponController , update_cuponController}