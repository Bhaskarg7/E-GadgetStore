import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./allproducts.css";

const Allproducts = ({ allProductsData, addToCart }) => {
  const navigate = useNavigate();

  return (
    <div className="products-wrapper">
      <h1 className="page-header">✨ Explore Our Exclusive Collection ✨</h1>
      <div className="product-grid">
        {allProductsData.map((product) => (
          <div className="product-card" key={product.id}>
            
            {/* Back Button at the Top Right
            <button
              className="back-btn"
              onClick={() => navigate(-1)}
            >
              <i className="fa fa-arrow-left"></i> Back
            </button> */}

            <div className="card-img">
              <img src={product.img} alt={product.name} />
              <span className="discount-badge">{product.discount}% OFF</span>
            </div>

            <div className="card-content">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">
                {product.desc || "High-quality product at a great price."}
              </p>

              <div className="rating">
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star"></i>
                <i className="fa fa-star-half"></i>
                <span>(4.5)</span>
              </div>

              <div className="card-footer">
                <div className="price">Rs {product.price}.00</div>
                <div className="buttons">

                  {/* "More Info" Button shifted left */}
                  <Link to={`/all-products/${product.id}`} className="more-info-btn">
                    <i className="fa fa-info-circle"></i> View Details
                  </Link>

                  {/* "Add to Cart" Button shifted right */}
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

export default Allproducts;
