import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET all products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET products by category
router.get("/products/category/:category", async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;