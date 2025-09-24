import { asyncHandler } from "../utils/async-handler.js";
import { prisma } from "../utils/db.js";

export const addToWishlist = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.userId as string;
    const { productId } = req.body;
    const exists = await prisma.wishlist.findFirst({
      where: { userId, productId },
    });
    if (exists) return res.status(400).json({ error: "Already in wishlist" });
    const item = await prisma.wishlist.create({ data: { userId, productId } });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

export const listWishlist = asyncHandler(async (req, res, next) => {
  try {
    const userId = req.userId as string;
    const items = await prisma.wishlist.findMany({
      where: { userId },
      include: { product: true },
    });
    res.json(items);
  } catch (err) {
    next(err);
  }
});
