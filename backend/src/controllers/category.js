const categoryModel = require('../models/categoryModel');
const fs = require('fs')

const cloudinary = require('cloudinary').v2
// -----Cloudinary Configuration----
    cloudinary.config({ 
        cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET // Click 'View API Keys' above to copy your API secret
    });
// --------------------add category--------------------
const add_category = async (req , res)=>{
    try{
        const {categoryName , creatorName} = req.body
        if(!categoryName || !creatorName) return res.status(404).json({message:'All fields required'})
        
        const existcategory = await categoryModel.findOne({categoryName})
        if(existcategory) return res.status(401).json({message:'Category already exist'})

        const categoryImage = await cloudinary.uploader.upload(req.file.path , {public_id:Date.now()}) 
        
        await new categoryModel({
            categoryName,
            creatorName,
            categoryImage:categoryImage.url
        }).save()
        fs.unlink(req.file.path , (err)=>{if(err)console.log(err)}) 
        res.status(200).json({message:'Category add successfull'})
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}
// --------------------get category--------------------
const get_all_category = async (req , res)=>{
    try{
        const allcategory = await categoryModel.find()
        res.status(200).json(allcategory)
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}
// --------------------update category status--------------------
const update_category_status = async (req , res)=>{
    try{
        const {categoryId , updateStatus } = req.body
        if(!categoryId) return res.status(404).json({message:'Category Id required'})
        if(updateStatus != 'approved' && updateStatus != 'cancel') return res.status(403).json({message:'Please select approved or cancel'})
        
        await categoryModel.findByIdAndUpdate(categoryId, {adminApproval:updateStatus})

        res.status(200).json({message:'Status update successfull'})
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}
// --------------------delete category--------------------
const delete_category = async (req , res)=>{
    try{
        const {delete_category_Id} = req.body
        await categoryModel.findByIdAndDelete({_id:delete_category_Id})
        
        res.status(200).json({message:'Category delete successfull'})
    }
    catch(err){
        res.status(500).json({message:'Internal Server Error'})
    }
}

module.exports = {add_category ,get_all_category , update_category_status , delete_category}