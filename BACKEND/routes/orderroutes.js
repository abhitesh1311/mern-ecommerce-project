import express from "express";
import {
  createOrder,
  getUserOrders,
  getSingleOrder,
  updateOrderStatus,
} from "../controller/ordercontroller.js";

const router = express.Router();

router.post("/create", createOrder);
router.get("/user/:userId", getUserOrders);
router.get("/:id", getSingleOrder);
router.put("/:id/status", updateOrderStatus);

export default router;