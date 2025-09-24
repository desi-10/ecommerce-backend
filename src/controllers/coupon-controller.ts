import * as couponService from "../services/coupon-service.js";
import { asyncHandler } from "../utils/async-handler.js";

export const createCoupon = asyncHandler(async (req, res, next) => {
  const coupon = await couponService.createCoupon(req.body);
  res.status(201).json(coupon);
});

export const getCoupons = asyncHandler(async (req, res, next) => {
  const coupons = await couponService.getCoupons();
  res.json(coupons);
});

export const applyCoupon = asyncHandler(async (req, res, next) => {
  const { code, orderTotal } = req.body;
  const result = await couponService.applyCoupon(code, orderTotal);
  res.json(result);
});
