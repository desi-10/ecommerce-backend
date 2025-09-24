import { Request, Response, NextFunction } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { prisma } from "../utils/db.js";
import * as categoryService from "../services/category-service.js";
import { ApiError } from "../utils/api-error.js";
import { categorySchema } from "../schema/category.js";

export const createCategory = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = categorySchema.safeParse(req.body);
    if (!parsed.success) return new ApiError("Invalid credentials");

    const category = await categoryService.createCategory(parsed.data);
    res.status(201).json(category);
  }
);
export const listCategories = asyncHandler(
  async (req: Request, res: Response) => {
    const categories = await categoryService.getCateories();
    res.json(categories);
  }
);
