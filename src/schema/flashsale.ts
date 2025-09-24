// validations/flashsale.schema.js
import { z } from "zod";

export const flashSaleSchema = z.object({
  productId: z.string().cuid(),
  discountPrice: z.number().positive(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
});

export type TypeFlashsale = z.infer<typeof flashSaleSchema>;
