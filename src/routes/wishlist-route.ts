import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import * as ctrl from "../controllers/wishlist-controller.js";

const router = Router();
router.post("/", authenticate, ctrl.addToWishlist);
router.get("/", authenticate, ctrl.listWishlist);

export default router;
