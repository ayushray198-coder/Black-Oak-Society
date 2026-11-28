import express from "express";

import { addToCart, getUserCart , updateCartQuantity, removeCartItem, clearCart} from "../controllers/cart.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import validateObjectId from "../middlewares/validateObjectId.middleware.js";

const router = express.Router();

// Add To Cart
router.post("/", authMiddleware, addToCart);


// Get User Cart
router.get("/", authMiddleware, getUserCart);

// Update Cart Quantity
router.put("/:id", authMiddleware, validateObjectId, updateCartQuantity);


// Clear User Cart
router.delete("/clear", authMiddleware, clearCart);

// Remove Cart Item
router.delete("/:id", authMiddleware, validateObjectId, removeCartItem);


export default router;
