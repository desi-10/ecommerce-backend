import z from "zod";
import { asyncHandler } from "../utils/async-handler.js";
import { prisma } from "../utils/db.js";
import { ApiError } from "../utils/api-error.js";
import * as orderService from "../services/order-service.js";
import { orderSchema } from "../schema/order.js";

export const createOrder = asyncHandler(async (req, res, next) => {
  const userId = req.userId as string;
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) return new ApiError("Invalid inputs");

  const order = await orderService.createOrder(userId, parsed.data);
  res.status(201).json(order);
});

export const getUserOrders = asyncHandler(async (req, res) => {
  const userId = req.userId as string;
  const orders = await orderService.getUserOrders(userId);
  res.json(orders);
});

export const getOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.getOrders();
  res.json();
});

export const getOrder = asyncHandler(async (req, res) => {
  const orderId = req.params.id;
  const order = await orderService.getOrder(orderId);
  res.json();
});
