import { TypeCoupon } from "../schema/coupon.js";
import { prisma } from "../utils/db.js";

export async function createCoupon(data: TypeCoupon) {
  return prisma.coupon.create({ data });
}

export async function getCoupons() {
  return prisma.coupon.findMany();
}

export async function applyCoupon(code: string, orderTotal: number) {
  const coupon = await prisma.coupon.findUnique({ where: { code } });
  if (!coupon) throw new Error("Invalid coupon");

  const now = new Date();
  if (now < coupon.validFrom || now > coupon.validUntil) {
    throw new Error("Coupon expired or not active");
  }

  const discount = (orderTotal * coupon.discountPercentage) / 100;
  return { discount, finalAmount: orderTotal - discount };
}
