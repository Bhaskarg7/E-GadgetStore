const Stripe = require("stripe");
const stripe = new Stripe("pk_test_TYooMQauvdEDq54NiTphI7jx"); // Replace with your actual Stripe secret key

// Test Stripe Connection
exports.testStripe = async (req, res) => {
  try {
    const balance = await stripe.balance.retrieve();
    res.json({ message: "Stripe connected!", balance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Process Payment Function
exports.processPayment = async (req, res) => {
  try {
    const { amount, currency } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      payment_method_types: ["card"],
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
