const { generateslug, generateSKU } = require("../helpers/allGenarator");

const product_Controller =async (req, res) => {
  try {
    const {
      title,
      price,
      varient,
      categoryId,
      review,
      discountPrice,
      tags,
      stock
    } = req.body;
    // --------generate data
    const slug = generateslug(title)
    const sku = generateSKU(title)
    // -------send data
    res.status(200).send('add product successfull')
  } 
  catch (err) {
    console.log(err)
    res.status(500).send(`Internal Server Error${err}`);
  }
};

module.exports = {product_Controller}
