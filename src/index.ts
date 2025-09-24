import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/product-route.js";
import categoryRoutes from "./routes/category-route.js";
import orderRoutes from "./routes/order-route.js";
import reviewRoutes from "./routes/review-route.js";
import wishlistRoutes from "./routes/wishlist-route.js";
import { errorHandler } from "./middlewares/error-middleware.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/wishlist", wishlistRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
