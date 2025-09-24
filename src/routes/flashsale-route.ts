// routes/flashsale.routes.js
import express from "express";
import * as flashSaleController from "../controllers/flashsale-controller.js";

const router = express.Router();

router.post("/", flashSaleController.createFlashSale); // admin
router.get("/", flashSaleController.getActiveFlashSales);

export default router;
