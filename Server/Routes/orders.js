const express = require("express");
const router = express.Router();
const { createOrder, getOrders } = require("../Controller/orderController"); // ✅ Correct Import

// ✅ Ensure the function names match exactly
router.post("/create", createOrder); // ✅ Use createOrder function
router.get("/list", getOrders); // ✅ Use getOrders function

module.exports = router;
