import z from "zod";

export const reviewSchema = z.object({
  productId: z.string(),
  rating: z.coerce.number(),
  comment: z.string().optional(),
});

export type TypeReview = z.infer<typeof reviewSchema>;
