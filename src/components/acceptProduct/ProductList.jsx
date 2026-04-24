import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ProductList.css";

const Allproducts1 = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="products-wrapper">
      {/* <h1 className="page-header">✨ Explore Our Exclusive Collection ✨</h1> */}
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            
            {/* Discount Badge (only if discount exists) */}
            

            {/* Product Image */}
            <div className="card-img">
              <img src={product.image} alt={product.name} />
              {product.discount > 0 && (
              <span className="discount-badge">{product.discount}% OFF</span>
            )}
            </div>

            {/* Product Content */}
            <div className="card-content">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">
                {product.description || "High-quality product at a great price."}
              </p>

              {/* Product Rating */}
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={
                      i < Math.floor(product.rating) ? "fa fa-star" :
                      i < product.rating ? "fa fa-star-half" :
                      "fa fa-star-o"
                    }
                  ></i>
                ))}
                <span> ({product.rating})</span>
              </div>

              {/* Price and Buttons */}
              <div className="card-footer">
                <div className="price">Rs {product.price}.00</div>
                <div className="buttons">
                  <Link to={`/all-products/${product._id}`} className="more-info-btn">
                    <i className="fa fa-info-circle"></i> View Details
                  </Link>

                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    <i className="fa fa-cart-plus"></i> Add to Cart
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Allproducts1;
