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

module.exports = {add_cuponController}