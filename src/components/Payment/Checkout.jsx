import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import styles from "./Checkout.module.css"; // Import the styles as a module

// Load Stripe
const stripePromise = loadStripe("your_stripe_publishable_key");

const Checkout = ({ cartItems, user }) => {
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const handleCheckout = async () => {
    if (!address) return alert("Please enter your address");
  
    if (paymentMethod === "stripe") {
      // Stripe Payment
      if (!stripe || !elements) {
        return;
      }
      const { data } = await axios.post("http://localhost:8000/api/payment/create-checkout-session", { products: cartItems });
      window.location.href = data.url; 
    } else {
      // ✅ Cash on Delivery Order (Database Store)
      try {
        const response = await axios.post("http://localhost:8000/api/orders/cod-order", {
          userId: user._id,  // ✅ Correct: Send only user._id
          products: cartItems,
          address,
        });
        
        
        if (response.data.success) {
          alert("Order placed successfully! Pay on delivery.");
          navigate("/orders");
        } else {
          alert("Failed to place order!");
        }
      } catch (error) {
        console.error("Error placing COD order:", error.response?.data || error.message);
        alert("Error placing order: " + error.message);
      }
    }
  };
  

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Checkout</h2>

      <label className={styles.label}>Address:</label>
      <input
        type="text"
        className={styles.input}
        placeholder="Enter your address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <h3 className={styles.paymentMethodTitle}>Select Payment Method:</h3>
      <div className={styles.paymentButtons}>
        <button
          onClick={() => setPaymentMethod("stripe")}
          className={`${styles.paymentButton} ${paymentMethod === "stripe" ? styles.selected : ""}`}
        >
          Pay with Card (Stripe)
        </button>
        <button
          onClick={() => setPaymentMethod("cod")}
          className={`${styles.paymentButton} ${paymentMethod === "cod" ? styles.selected : ""}`}
        >
          Cash on Delivery
        </button>
      </div>

      {/* Stripe Card Element */}
      {paymentMethod === "stripe" && (
        <div className={styles.cardElementWrapper}>
          <label className={styles.label}>Card Details:</label>
          <CardElement className={styles.cardElement} />
        </div>
      )}

      <button onClick={handleCheckout} className={styles.placeOrderButton}>
        Place Order
      </button>
    </div>
  );
};

// Wrap the Checkout component with Elements provider to make Stripe Elements work
const StripeCheckoutWrapper = ({ cartItems, user }) => {
  return (
    <Elements stripe={stripePromise}>
      <Checkout cartItems={cartItems} user={user} />
    </Elements>
  );
};

export default StripeCheckoutWrapper;
