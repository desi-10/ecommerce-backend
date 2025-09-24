import { StatusCodes } from "http-status-codes";
import { TypeOrder } from "../schema/order.js";
import { prisma } from "../utils/db.js";
import { applyCoupon } from "./coupon-service.js";
import { getFlashSaleByProduct } from "./flashsale-service.js";
import { ApiError } from "../utils/api-error.js";

export const createOrder = async (userId: string, data: TypeOrder) => {
  const { items, couponCode } = data;

  const productIds = items.map((i) => i.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
  });

  const productMap = new Map(products.map((p) => [p.id, p]));

  let total = 0;
  const orderItemsData = [];

  for (const i of items) {
    const product = productMap.get(i.productId);
    if (!product || product.stock < i.quantity) {
      throw new ApiError(
        `Product ${i.productId} not available or insufficient stock`,
        StatusCodes.BAD_REQUEST
      );
    }

    // 🔥 check flash sale
    const flashSale = await getFlashSaleByProduct(i.productId);
    const price = flashSale
      ? flashSale.discountPrice
      : product.salePrice ?? product.price ?? 0;

    total += price * i.quantity;

    orderItemsData.push({
      productId: i.productId,
      quantity: i.quantity,
      price,
    });
  }

  // 🎟 apply coupon if provided
  if (couponCode) {
    const { finalAmount } = await applyCoupon(couponCode, total);
    total = finalAmount;
  }

  // 📝 create order
  const order = await prisma.order.create({
    data: {
      userId,
      total,
      status: "PENDING",
      items: { create: orderItemsData },
    },
    include: { items: true },
  });

  // 📉 decrement stock
  for (const i of items) {
    const product = productMap.get(i.productId)!;
    const newStock = product.stock - i.quantity;

    await prisma.product.update({
      where: { id: i.productId },
      data: { stock: { decrement: i.quantity }, inStock: newStock > 0 },
    });
  }

  return order;
};

export const getUserOrders = async (userId: string) => {
  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: true },
  });

  return orders;
};

export const getOrders = async () => {
  const orders = await prisma.order.findMany();

  return orders;
};

export const getOrder = async (orderId: string) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  return order;
};
