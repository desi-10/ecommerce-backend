import { StatusCodes } from "http-status-codes";
import { TypeCategory } from "../schema/category.js";
import { ApiError } from "../utils/api-error.js";
import { prisma } from "../utils/db.js";

// ✅ Create
export const createCategory = async (data: TypeCategory) => {
  const existing = await prisma.category.findUnique({
    where: { name: data.name },
  });

  if (existing) {
    throw new ApiError("Category already exists", StatusCodes.CONFLICT);
  }

  const category = await prisma.category.create({
    data: {
      name: data.name,
      products: data.products
        ? {
            connect: data.products.map((productId) => ({
              id: productId,
            })),
          }
        : undefined,
    },
    include: { products: true },
  });

  return category;
};

// ✅ Read all
export const getCategories = async () => {
  return prisma.category.findMany({
    include: { products: true },
  });
};

// ✅ Read one
export const getCategory = async (id: string) => {
  const category = await prisma.category.findUnique({
    where: { id },
    include: { products: true },
  });

  if (!category) {
    throw new ApiError("Category not found", StatusCodes.NOT_FOUND);
  }

  return category;
};

// ✅ Update
export const updateCategory = async (
  id: string,
  data: Partial<TypeCategory>
) => {
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) {
    throw new ApiError("Category not found", StatusCodes.NOT_FOUND);
  }

  const updated = await prisma.category.update({
    where: { id },
    data: {
      name: data.name ?? category.name,
      products: data.products
        ? {
            set: [], // clear old relations
            connect: data.products.map((productId) => ({
              id: productId,
            })),
          }
        : undefined,
    },
    include: { products: true },
  });

  return updated;
};

// ✅ Delete
export const deleteCategory = async (id: string) => {
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) {
    throw new ApiError("Category not found", StatusCodes.NOT_FOUND);
  }

  await prisma.category.delete({
    where: { id },
  });

  return { message: "Category deleted successfully" };
};
