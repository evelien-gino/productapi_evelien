const express = require("express");
const router = express.Router();
const products = require("../products/product");

// Route to get all products
router.get("/", (req, res) => {
  res.json(products);
});

// Route to get all unique product categories
router.get("/categories", (req, res) => {
  // Use Set to automatically handle uniqueness
  const categories = [...new Set(products.map((product) => product.category))];
  res.json({ categories: categories });
});

// Route to get all products that are in stock
router.get("/instock", (req, res) => {
  res.json(products.filter((product) => product.inStock));
});

module.exports = router;
