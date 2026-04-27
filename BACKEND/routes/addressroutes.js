import express from "express";
import {
  addAddress,
  getUserAddresses,
  getSingleAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../controller/addresscontroller.js";

const router = express.Router();

router.post("/add", addAddress);
router.get("/user/:userId", getUserAddresses);
router.get("/:id", getSingleAddress);
router.put("/:id", updateAddress);
router.delete("/:id", deleteAddress);
router.patch("/default/:id", setDefaultAddress);

export default router;