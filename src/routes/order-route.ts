import { Router } from "express";
import { authenticate } from "../middlewares/auth.js";
import * as ctrl from "../controllers/order-controller.js";

const router = Router();

router.post("/", authenticate, ctrl.createOrder);
router.get("/", authenticate, ctrl.getUserOrders);
router.get("/", authenticate, ctrl.getOrders);

export default router;
