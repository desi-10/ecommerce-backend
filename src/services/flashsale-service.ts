import { StatusCodes } from "http-status-codes";
import { TypeFlashsale } from "../schema/flashsale.js";
import { ApiError } from "../utils/api-error.js";
import { prisma } from "../utils/db.js";

export async function createFlashSale(data: TypeFlashsale) {
  const product = await prisma.product.findUnique({
    where: { id: data.productId },
  });

  if (!product) throw new ApiError("Product not found", StatusCodes.NOT_FOUND);
  if (!product.inStock)
    throw new ApiError("Product is out of stock", StatusCodes.BAD_REQUEST);

  return prisma.flashSale.create({ data });
}

export async function getActiveFlashSales() {
  const now = new Date();
  return prisma.flashSale.findMany({
    where: {
      startTime: { lte: now },
      endTime: { gte: now },
    },
    include: { product: true },
  });
}

export async function getFlashSaleByProduct(productId: string) {
  const now = new Date();
  return prisma.flashSale.findFirst({
    where: {
      productId,
      startTime: { lte: now },
      endTime: { gte: now },
    },
  });
}
