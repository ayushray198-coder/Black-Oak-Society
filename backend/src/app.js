import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import authRoutes from "../routes/auth.routes.js";
import brandRoutes from "../routes/brand.routes.js";
import uploadRoutes from "../routes/upload.routes.js";
import categoryRoutes from "../routes/category.routes.js";
import productRoutes from "../routes/product.routes.js";
import cartRoutes from "../routes/cart.routes.js";
import wishlistRoutes from "../routes/wishlist.routes.js";
import addressRoutes from "../routes/address.routes.js";
import orderRoutes from "../routes/order.routes.js";
import paymentRoutes from "../routes/payment.routes.js";
import adminRoutes from "../routes/admin.routes.js";

import errorMiddleware from "../middlewares/error.middleware.js";

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const isLocalOrigin = (origin) =>
  /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

// ===============================
// Security
// ===============================

app.use(helmet());

// ===============================
// CORS Configuration
// ===============================

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        (process.env.NODE_ENV !== "production" && isLocalOrigin(origin))
      ) {
        return callback(null, true);
      }

      const error = new Error("Origin is not allowed by CORS.");
      error.statusCode = 403;
      return callback(error);
    },
    credentials: true,
  })
);

// ===============================
// Middlewares
// ===============================

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// ===============================
// API Routes
// ===============================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Black Oak Society API is running 🚀",
  });
});



app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/brands", brandRoutes);

app.use("/api/v1/uploads", uploadRoutes);

app.use("/api/v1/categories", categoryRoutes);

app.use("/api/v1/products", productRoutes);

app.use("/api/v1/cart", cartRoutes);

app.use("/api/v1/wishlist", wishlistRoutes);

app.use("/api/v1/addresses", addressRoutes);

app.use("/api/v1/orders", orderRoutes);

app.use("/api/v1/payments", paymentRoutes);

// ===============================
// Admin Routes
// ===============================

app.use("/api/v1/admin", adminRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

// ===============================
// Error Middleware
// ===============================

app.use(errorMiddleware);

export default app;
