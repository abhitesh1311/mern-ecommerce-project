import express from "express";
import {
  addProduct,
  getAllProducts,
  getSingleProduct,
  deleteProduct,
  updateProduct,
} from "../controller/productcontroller.js";

const router = express.Router();

router.post("/add", addProduct);
router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;