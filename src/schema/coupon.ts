// validations/coupon.schema.js
import { z } from "zod";

export const CouponSchema = z.object({
  code: z.string().min(3).max(20),
  discountPercentage: z.number().min(1).max(100),
  validFrom: z.string().datetime(),
  validUntil: z.string().datetime(),
  usageLimit: z.number().optional(), // how many times it can be used
});

export const applyCouponSchema = z.object({
  code: z.string(),
  orderTotal: z.number().positive(),
});

export type TypeCoupon = z.infer<typeof CouponSchema>;
export type TypeApplyCoupon = z.infer<typeof applyCouponSchema>;
