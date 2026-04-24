import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./QuickViewModal.css";

const QuickViewModal = ({ isOpen, onClose, product, addToCart }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="quick-view-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="quick-view-modal glass"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <button className="close-btn-modal" onClick={onClose}>
              <i className="fas fa-times"></i>
            </button>
            <div className="modal-content">
              <div className="modal-img-container">
                <img src={product.img || product.cover} alt={product.name} />
              </div>
              <div className="modal-details">
                <h2>{product.name}</h2>
                <div className="modal-rating">
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <span>(120 Reviews)</span>
                </div>
                <h3 className="modal-price">${product.price}.00</h3>
                <p className="modal-desc">
                  This is a premium product designed to provide the best experience. 
                  High-quality materials, elegant design, and top-tier performance.
                </p>
                <div className="modal-actions">
                  <motion.button 
                    className="btn-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      addToCart(product);
                      onClose();
                    }}
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
