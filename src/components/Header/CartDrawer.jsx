import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import "./CartDrawer.css";

const CartDrawer = ({ isOpen, onClose, cartItems }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="cart-drawer glass"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className="cart-header">
              <h2>Your Cart</h2>
              <button onClick={onClose} className="close-btn">
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="cart-content">
              {cartItems?.length === 0 ? (
                <div className="empty-cart">
                  <i className="fas fa-shopping-basket"></i>
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-drawer-item">
                      <img src={item.cover} alt={item.name} />
                      <div className="item-details">
                        <h4>{item.name}</h4>
                        <div className="price-qty">
                          <span>${item.price}</span>
                          <span>Qty: {item.qty}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartItems?.length > 0 && (
              <div className="cart-footer">
                <Link to="/cart" onClick={onClose} className="btn-primary checkout-btn">
                  View Full Cart & Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
