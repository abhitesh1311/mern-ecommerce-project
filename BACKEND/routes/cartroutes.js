import express from "express";
import {
  addToCart,
  getCartItems,
  removeCartItem,
  clearCart,
} from "../controller/cartcontroller.js";

const router = express.Router();

// Add to Cart
router.post("/add", addToCart);

// Get All Cart Items by User
router.get("/:userId", getCartItems);

// Remove Single Item from Cart
router.delete("/remove/:id", removeCartItem);

// Clear Full Cart
router.delete("/clear/:userId", clearCart);

export default router;