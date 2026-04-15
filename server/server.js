import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express(); // ⚠️ MUST BE BEFORE app.use

app.use(express.json());
app.use(cors());

// ROUTES
app.use("/api", productRoutes);
app.use("/api/auth", authRoutes);

// DB CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/clothing-hub")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});