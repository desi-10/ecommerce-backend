import * as flashSaleService from "../services/flashsale-service.js";
import { asyncHandler } from "../utils/async-handler.js";

export const createFlashSale = asyncHandler(async (req, res, next) => {
  const flashSale = await flashSaleService.createFlashSale(req.body);
  res.status(201).json(flashSale);
});

export const getActiveFlashSales = asyncHandler(async (req, res, next) => {
  const sales = await flashSaleService.getActiveFlashSales();
  res.json(sales);
});
