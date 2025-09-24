import { TypeProduct } from "../schema/product.js";
import { prisma } from "../utils/db.js";

export async function createProduct(data: TypeProduct) {
  const { images, ...rest } = data;

  const product = await prisma.product.create({
    data: {
      ...rest,
      images: images
        ? {
            create: images.map((img) => ({
              url: img.url, // 👈 adjust to your Image model field
            })),
          }
        : undefined,
    },
    include: { images: true },
  });

  return product;
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      images: true,
      reviews: true,
      category: true,
    },
  });
}

export async function listProducts({
  page = 1,
  limit = 10,
  q,
  categoryId,
}: {
  page?: number;
  limit?: number;
  q?: string;
  categoryId?: string;
}) {
  const skip = (page - 1) * limit;

  const where: any = {};
  if (q) where.name = { contains: q, mode: "insensitive" };
  if (categoryId) where.categoryId = categoryId;

  const [total, data] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" }, // 👈 stable pagination
      include: { images: true },
    }),
  ]);

  return {
    total,
    data,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

export async function updateProduct(id: string, payload: Partial<TypeProduct>) {
  const { images, ...rest } = payload;

  // Wrap in transaction for safety
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.update({
      where: { id },
      data: rest,
      include: { images: true },
    });

    if (images) {
      await tx.image.deleteMany({ where: { productId: id } });
      await tx.image.createMany({
        data: images.map((img) => ({
          url: img.url, // 👈 adjust to your Image model
          productId: id,
        })),
      });
    }

    return tx.product.findUnique({
      where: { id },
      include: { images: true, reviews: true, category: true },
    });
  });
}

export async function deleteProduct(id: string) {
  return prisma.$transaction(async (tx) => {
    await tx.image.deleteMany({ where: { productId: id } });
    return tx.product.delete({ where: { id } });
  });
}
