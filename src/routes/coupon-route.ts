// routes/coupon.routes.js
import express from "express";
import * as couponController from "../controllers/coupon-controller.js";

const router = express.Router();

router.post("/", couponController.createCoupon); // admin
router.get("/", couponController.getCoupons);
router.post("/apply", couponController.applyCoupon);

export default router;
