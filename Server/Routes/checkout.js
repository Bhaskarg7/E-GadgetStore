const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../Model/Order");
require("dotenv").config();

const router = express.Router();

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// 📌 Create Razorpay Order
router.post("/create-payment", async (req, res) => {
  try {
    const { totalAmount, userName, email, cartItems } = req.body;

    const options = {
      amount: totalAmount * 100, // Amount in paise
      currency: "INR",
      receipt: `order_rcpt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    // Save the order to the database with status 'pending'
    const newOrder = new Order({
      userName,
      email,
      cartItems,
      totalAmount,
      orderId: order.id,
      paymentStatus: "pending",
    });
    await newOrder.save();

    res.json({ success: true, orderId: order.id });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 📌 Verify Payment
router.post("/verify-payment", async (req, res) => {
  try {
    const { orderId, paymentId } = req.body;
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(orderId + "|" + paymentId)
      .digest("hex");

    // Retrieve the order from the database
    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(400).json({ success: false, message: "Order not found!" });
    }

    // Mark the payment as successful
    if (generatedSignature === req.body.signature) {
      order.paymentId = paymentId;
      order.paymentStatus = "completed";
      await order.save();

      // Respond with success
      res.json({ success: true, message: "Payment verified successfully!" });
    } else {
      res.status(400).json({ success: false, message: "Payment verification failed!" });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
