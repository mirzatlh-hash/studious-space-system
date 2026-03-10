// ecommerce/backend/routes/cartRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
  addToCart,
  clearCart,
  getCart,
  mergeGuestCart,
  removeCartItem,
  updateCartItem,
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/", getCart);       
router.post("/merge", protect, mergeGuestCart);             // ← changed to "/" (current user)
router.put("/update/:productId", updateCartItem);
router.delete("/remove/:productId", removeCartItem);
router.delete("/clear", clearCart);

export default router;