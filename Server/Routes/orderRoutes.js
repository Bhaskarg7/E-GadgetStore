const express = require("express");
const Order = require("../Model/Order"); // Ensure the Order model is imported
const router = express.Router();

// 📌 Create COD Order (Without Online Payment)
router.post("/cod-order", async (req, res) => {
  try {
    const { userId, products, address } = req.body;

    // Create a new order in the database
    const newOrder = new Order({
      userId,
      products,
      totalAmount: products.reduce((total, item) => total + item.price * item.qty, 0),
      address,
      paymentStatus: "Pending", // Payment is pending for COD
      paymentMethod: "Cash on Delivery",
    });

    await newOrder.save();
    res.status(201).json({ success: true, message: "COD Order placed successfully", order: newOrder });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
