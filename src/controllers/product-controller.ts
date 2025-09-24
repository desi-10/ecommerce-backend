import * as productService from "../services/product-service.js";
import { createProductSchema, updateProductSchema } from "../schema/product.js";
import { asyncHandler } from "../utils/async-handler.js";

export const createProductHandler = asyncHandler(async (req, res, next) => {
  const parsed = createProductSchema.parse(req.body);
  const product = await productService.createProduct(parsed);
  res.status(201).json(product);
});

export const getProductHandler = asyncHandler(async (req, res, next) => {
  const product = await productService.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
});

export const listProductsHandler = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const q = req.query.q as string;
  const categoryId = req.query.categoryId as string;
  const result = await productService.listProducts({
    page,
    limit,
    q,
    categoryId,
  });
  res.json(result);
});

export const updateProductHandler = asyncHandler(async (req, res) => {
  const parsed = updateProductSchema.parse(req.body);
  const product = await productService.updateProduct(req.params.id, parsed);
  res.json(product);
});

export const deleteProductHandler = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  res.status(204).send();
});
