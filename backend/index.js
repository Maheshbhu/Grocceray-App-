import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDb } from "./Database/ConnectDb.js";
import userRoutes from "./Routes/user.routes.js";

import sellerRoutes from "./Routes/seller.routes.js";
import productRoutes from "./Routes/product.routes.js"
import { connectCloudinary } from "./config/cloudinary.js";
import { upload } from "./config/multer.js";
import cartRoutes from "./Routes/cart.routes.js"
import orderRoutes from "./Routes/order.route.js";

import addressRoute from "./Routes/address.route.js"

dotenv.config();


const app = express();

const allowedOrigins = ["http://localhost:5173"];

app.use(express.json());
connectDb();
connectCloudinary();
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(cookieParser()); // ✅ FIXED

// API Endpoints
app.get("/", (req, res) => {
  res.send("Hello world");
});

app.use("/api/user",userRoutes);
app.use("/api/seller",sellerRoutes);
app.use("/api/product",productRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/order",orderRoutes)
app.use("/api/address",addressRoute);

const PORT = process.env.PORT || 4000;


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
