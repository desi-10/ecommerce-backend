import express from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.js";
const controller = require("../controllers/productController");

const router = express.Router();

router.get("/", controller.listProductsHandler);
router.get("/:id", controller.getProductHandler);

// admin protected
router.post("/", authenticate, authorizeAdmin, controller.createProductHandler);
router.put(
  "/:id",
  authenticate,
  authorizeAdmin,
  controller.updateProductHandler
);
router.delete(
  "/:id",
  authenticate,
  authorizeAdmin,
  controller.deleteProductHandler
);

export default router;
