import express from "express";
import { addToCart, clearCart, getUserCart, removeFromCart, updateCartItemQuantity } from "../Controllers/cart.js";
import { isAuthenticated } from "../Middlewares/Auth.js";

const router = express.Router();

// Add to Cart
// @api - /api/cart/add
router.post("/add", isAuthenticated, addToCart);

// Get User Cart
// @api - /api/cart/
router.get("/user", isAuthenticated, getUserCart);

// Remove from Cart
// @api - /api/cart/remove
router.delete("/remove/:productId", isAuthenticated, removeFromCart);

// Clear Cart
// @api - /api/cart/clear
router.delete("/clear", isAuthenticated, clearCart)

// Update Cart Item Quantity
// @api - /api/cart/update
router.post("/update", isAuthenticated, updateCartItemQuantity)

export default router;