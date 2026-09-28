const { default: mongoose } = require("mongoose");
const { generateslug, generateSKU } = require("../helpers/allGenarator");
const productModel = require("../models/productModel");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
// -----Cloudinary Configuration----
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
// ---------------- Upload Product Controller------------------
const product_Controller = async (req, res) => {
  try {
    const {
      title,
      price,
      varient,
      categoryId,
      review,
      discountPrice,
      tags,
      stock,
    } = req.body;
    // --------generate data
    const sluggen = generateslug(title);
    const skugen = generateSKU(title);
    // // -------- get Image
    const getThumbnail = req.files.thumbnail[0].path
    const getSubImages = req.files.subImages?.map((item) => {
      return item.path;
    });
    // -------- upload Image
    const uploadThumbnail = await cloudinary.uploader.upload(getThumbnail, {
      public_id: Date.now(),
      folder: "productThumbnail",
    });
    fs.unlink(getThumbnail, (err) => {
      if (err) console.log(err);
    });

    const subImagesLink = await Promise.all(
      getSubImages.map(async (item) => {
        const uploadLink = await cloudinary.uploader.upload(item, {
          public_id: Date.now(),
          folder: "ProductSubImage",
        });
        fs.unlink(item, (err) => {
          if (err) console.log(err);
        });
        return uploadLink.secure_url;
      })
    );
    // // -------send data
    await new productModel({
      title,
      thumbnail:uploadThumbnail.url,
      subImages:subImagesLink,
      price,
      review:JSON.parse(review),
      categoryId,
      varient:JSON.parse(varient),
      discountPrice,
      tags,
      stock,
      slug:sluggen,
      SKU:skugen,
    }).save()

    res.status(200).json({message:'Product Upload Successfull'})
  } catch (err) {
    console.log(err);
    res.status(500).json({message:'Internal Server Error'})
  }
};

// ----------------Product Status Update Controller------------------
const update_Status = async(req , res)=>{
  try{
    const {productId , productStatus} = req.body
    if(!productId) return res.status(401).json({message:'Product Id Required'})
    if(productStatus !== "approved" && productStatus !== "cancel") return res.status(401).json({message:'Please Select approved or cancel'})

    const findProduct = await productModel.findByIdAndUpdate(productId , {adminApproval:productStatus})
    
    if(!findProduct) return res.status(404).json({message:'Product not found on this Product Id'})
      res.status(200).json({message:'Product Status Update Successfull'})
  }
  catch(err){
    res.status(500).json({message:'Internal Server Error'})
  }
}
// ----------------Delete Product Controller------------------
const delete_product = async(req , res)=>{
  try{
    const {productId} = req.body
    if(!productId) return res.status(401).json({message:'Product Id Required'})
    await productModel.findByIdAndDelete(productId)
  res.status(200).json({message:'Product Delete Successfull'})
  }
  catch(err){
    res.status(500).json({message:'Internal Server Error'})
  }
}

// ----------------Get Dashboard Product Controller------------------
const dashboard_product =async (req , res)=>{
  try{
    // -----getting data from client
    const {filterProduct} = req.body
    const {limit , page ,minPrice , maxPrice , sortBy} = req.query
    // -----filter by category or all
    const filterBy = {}
    const sortByPrice = {}
    // -----setting product limit PerPage
    const limitPerPage = limit || 5  //--set limit per page
    const skipProduct = limitPerPage*(page-1)  //--set skip product with limit per page
    if(minPrice && maxPrice) filterBy.discountPrice = {$gte:minPrice , $lte:maxPrice} //--set min&max price
    if(filterProduct != "all") filterBy.categoryId = filterProduct //--filter product category id or all
    if(sortBy == 'ASC') sortByPrice.discountPrice = 1 //--filter price sortBy low to high
    if(sortBy == 'DASC') sortByPrice.discountPrice = -1 //--filter price sortBy high to low

    const showProduct = await productModel.find(filterBy).limit(limitPerPage).skip(skipProduct).sort(sortByPrice).select('discountPrice')
    res.status(200).json(showProduct)
  }
  catch(err){
        res.status(500).json({message:'Internal Server Error'})
  }
}
// ----------------Get Public Product Controller------------------
const public_product =async (req , res)=>{
  try{
    // -----getting data from client
    const {filterProduct , limit , page ,minPrice , maxPrice , sortBy} = req.query
    // -----filter by category or all
    const filterBy = {adminApproval:"approved"}
    const sortByPrice = {}
    // -----setting product limit PerPage
    const currentPage = parseInt(page, 10) || 1
    const limitPerPage = parseInt(limit, 10) || 5  //--set limit per page
    const skipProduct = limitPerPage * (currentPage - 1)  //--set skip product with limit per page
    if(minPrice && maxPrice) filterBy.discountPrice = {$gte:minPrice , $lte:maxPrice} //--set min&max price
    if(filterProduct && filterProduct.toLowerCase() !== "all") filterBy.categoryId = filterProduct //--filter product category id or all
    if(sortBy == 'ASC') sortByPrice.discountPrice = 1 //--filter price sortBy low to high
    if(sortBy == 'DASC') sortByPrice.discountPrice = -1 //--filter price sortBy high to low

    const showProduct = await productModel.find(filterBy).limit(limitPerPage).skip(skipProduct).sort(sortByPrice).select('title thumbnail slug discountPrice')
    res.status(200).json(showProduct)
  }
  catch(err){
    res.status(500).json({message:'Internal Server Error'})
  }
}
// ----------------Get single Product Controller------------------
const get_single_product = async (req , res)=>{
  try{
    const {slug} = req.params  //---getting data from client
    const exisitProduct = await productModel.findOne({slug}) //--- find product from db with slug
    res.status(200).json(exisitProduct)
  }
  catch(err){
    res.status(500).json({message:'Internal Server Error'})
  }
}

// ----------------Review Product Controller------------------
const review_product = async(req , res)=>{
  try{
    // ------get data from body
    const {productId , reviewComment} = req.body
    // ------set review
    if(!mongoose.Types.ObjectId.isValid(reviewComment.reviewId)) return res.status(404).json({message:'Invalid reviewer User Id'}) //--reviewer id check
    const exisitProduct = await productModel.findById(productId) //--product find
    exisitProduct.review.push(reviewComment)  //--product push and update
    exisitProduct.save()  //--product save to db
    res.status(200).json({message:'review add successfull'})
  }
  catch(err){
    res.status(500).json({message:'Internal Server Error'})
  }
}



module.exports = { product_Controller , update_Status , delete_product , dashboard_product , public_product , get_single_product , review_product };
