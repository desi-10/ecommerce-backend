import z from "zod";

export const ProductSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  sku: z.string().optional(),
  price: z.number().nonnegative(),
  salePrice: z.number().nonnegative().optional(),
  inStock: z.boolean().optional(),
  stock: z.number().int().nonnegative().optional(),
  categoryId: z.string().optional(),
  images: z
    .array(z.object({ url: z.string().url(), altText: z.string().optional() }))
    .optional(),
});

export const updateProductSchema = ProductSchema.partial();

export type TypeProduct = z.infer<typeof ProductSchema>;
export type TypeUpdateProduct = z.infer<typeof updateProductSchema>;
