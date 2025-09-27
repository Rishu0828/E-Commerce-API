import express from "express";
import { addProduct, deleteProductById, getAllProducts, getProductById, updateProductById } from "../Controllers/product.js";

const router = express.Router();

// Add product routes here
// @api - /api/product/add
router.post("/add", addProduct)

// Get All Products
// @api - /api/product/all
router.get("/all", getAllProducts)

// Get Single Product by ID
// @api - /api/product/:id
router.get("/:id", getProductById);

// Update Product by ID
// @api - /api/product/:id
router.put("/:id", updateProductById);

// Delete Product by ID
// api - /api/product/:id
router.delete("/:id", deleteProductById);

export default router;