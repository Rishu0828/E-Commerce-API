import { Product } from "../Models/Product.js";

//Add Product
export const addProduct = async (req, res) => {
  try {
    let product = await Product.create(req.body);
    res
      .status(201)
      .json({
        message: "Product Added Successfully......!",
        product,
        success: true,
      });
  } catch (error) {
    res
      .status(500)
      .json(error.message, { message: "Add Product Error", success: false });
  }
};

// Get All Products
export const getAllProducts = async (req, res) => {
  try {
    let products = await Product.find();

    if (!products) {
      return res
        .status(404)
        .json({ message: "No Products Found", success: false });
    }

    res
      .status(200)
      .json({
        message: "All Products Fetched Successfully......!",
        products,
        success: true,
      });
  } catch (error) {
    res
      .status(500)
      .json(error.message, { message: "Fetch Products Error", success: false });
  }
};

// Get Single Product
export const getProductById = async (req, res) => {
  try {
    let productId = req.params.id;
    let product = await Product.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ message: "Product Not Found ID NOT Avilable", success: false });
    }
    res
      .status(200)
      .json({
        message: "Product Fetched Successfully......!",
        product,
        success: true,
      });
  } catch (error) {
    res
      .status(500)
      .json(error.message, { message: "Fetch Product Error", success: false });
  }
};

// Update Product By ID
export const updateProductById = async (req, res) => {
  try {
    let productId = req.params.id;
    let product = await Product.findByIdAndUpdate(productId, req.body, {
      new: true,
    });
    if (!product) {
      return res
        .status(404)
        .json({ message: "Product Not Found Invalid Id", success: false });
    }

    res
      .status(200)
      .json({
        message: "Product Updated Successfully......!",
        product,
        success: true,
      });
  } catch (error) {
    res
      .status(500)
      .json(error.message, { message: "Update Product Error", success: false });
  }
};


// Delete Product
export const deleteProductById = async (req, res) => {
  try{
    let productId = req.params.id;
    let product = await Product.findByIdAndDelete(productId);
    if(!product){
      return res.status(404).json({message: "Product Not Found Invalid Id", success: false});
    }

    res.status(200).json({message: "Product Deleted Successfully......!", product, success: true});


  } catch(error){ 
    res.status(500).json(error.message, {message: "Delete Product Error", success: false});
  }
};

