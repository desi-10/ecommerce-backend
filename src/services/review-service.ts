import { StatusCodes } from "http-status-codes";
import { ApiError } from "../utils/api-error.js";
import { prisma } from "../utils/db.js";

export const createReview = async (
  userId: string,
  productId: string,
  rating: number,
  comment: string
) => {
  const exists = await prisma.product.findUnique({
    where: { id: productId },
  });
  if (!exists) return new ApiError("Product not found", StatusCodes.NOT_FOUND);

  const review = await prisma.review.create({
    data: { userId, productId, rating, comment },
  });

  return review;
};
