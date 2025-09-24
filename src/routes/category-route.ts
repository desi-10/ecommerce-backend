import express from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.js";
import {
  createCategory,
  listCategories,
} from "../controllers/category-controller.js";

const router = express.Router();

router.get("/", listCategories);
router.post("/", authenticate, authorizeAdmin, createCategory);

export default router;
