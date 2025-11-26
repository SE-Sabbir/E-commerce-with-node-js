const { get } = require("mongoose");
const { generateslug, generateSKU } = require("../helpers/allGenarator");
const productModel = require("../models/productModel");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
// -----Cloudinary Configuration----
cloudinary.config({
  cloud_name: "dxr5inpsy",
  api_key: "288775511976338",
  api_secret: "eUJZp8lk54P0zf5mKM9WncCrWPw",
});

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

    res.status(200).send("product add successfull");
  } catch (err) {
    console.log(err);
    res.status(500).send(`Internal Server Error${err}`);
  }
};

module.exports = { product_Controller };
