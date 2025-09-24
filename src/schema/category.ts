import z from "zod";

export const categorySchema = z.object({
  name: z.string().min(2, "Category name must be at least 2 characters"),
  products: z.array(z.string()).optional(),
});

export type TypeCategory = z.infer<typeof categorySchema>;
