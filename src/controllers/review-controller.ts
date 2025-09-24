import z from "zod";
import { asyncHandler } from "../utils/async-handler.js";
import * as reviewService from "../services/review-service.js";

export const createReview = asyncHandler(async (req, res, next) => {
  const userId = req.userId as string;
  const { productId, rating, comment } = req.body;

  const review = await reviewService.createReview(
    userId,
    productId,
    rating,
    comment
  );

  res.status(201).json(review);
});
