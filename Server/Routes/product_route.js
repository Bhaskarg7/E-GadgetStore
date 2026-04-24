const express = require("express");
const { createProduct, getProducts } = require("../Controller/product_controller");
const router = express.Router();

router.post("/products", createProduct);
router.get("/products", getProducts);

module.exports = router;
