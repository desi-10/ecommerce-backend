const express = require("express");
const { authenticate } = require("../middlewares/auth");
import * as ctrl from "../controllers/review-controller.js";

const router = express.Router();
router.post("/", authenticate, ctrl.createReview);

export default router;
