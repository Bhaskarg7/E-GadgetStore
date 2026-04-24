import React from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const location = useLocation();
  const cartItems = location.state?.cartItems || [];
  const totalPrice = cartItems.reduce((price, item) => price + item.qty * item.price, 0);

  const placeOrder = async () => {
    try {
      const res = await axios.post("http://localhost:8000/api/orders/create", {
        userName: "John Doe",
        email: "johndoe@example.com",
        cartItems,
        totalAmount: totalPrice,
      });

      if (res.data.success) {
        alert("Order placed successfully!");
      } else {
        alert("Failed to place order!");
      }
    } catch (error) {
      alert("Error placing order: " + error.message);
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>{item.name} - ${item.price} x {item.qty}</li>
        ))}
      </ul>
      <h3>Total: ${totalPrice}.00</h3>
      <button className="pay-btn" onClick={placeOrder}>Place Order</button>
    </div>
  );
};

export default CheckoutPage;
