const Order = require("../Model/Order"); // ✅ Ensure the Order Model is Correctly Imported

// Create Order Function
exports.createOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount, paymentStatus } = req.body;

    const newOrder = new Order({
      userId,
      items,
      totalAmount,
      paymentStatus,
    });

    await newOrder.save();
    res.status(201).json({ message: "Order created successfully", order: newOrder });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Orders Function
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
