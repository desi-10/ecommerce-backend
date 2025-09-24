import z from "zod";

export const orderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().cuid(),
        quantity: z.coerce.number().min(1),
      })
    )
    .min(1, "Minimum item should be 1"),
  couponCode: z.string().optional(),
});

export type TypeOrder = z.infer<typeof orderSchema>;
