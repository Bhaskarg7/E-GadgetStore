const express = require("express");
const router = express.Router();
const { testStripe, processPayment } = require("../Controller/paymentController"); // ✅ Import Both Functions

// Test Stripe Route
router.get("/test-stripe", testStripe); // ✅ Correct

// Payment Processing Route
router.post("/process-payment", processPayment);

module.exports = router;
