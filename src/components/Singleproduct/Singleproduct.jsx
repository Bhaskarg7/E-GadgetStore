import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./singleproduct.css";

const Singleproduct = ({ allProductsData, addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = allProductsData.find((item) => item.id === Number(id));

  if (!product) {
    return <div className="text-center text-red-500">Product not found</div>;
  }

  return (
    <>
      <section className="single-product">
        <div className="heading-prod">{product.name}</div>
        
        <div className="single-product-flex">
          <div className="single-img">
            <img src={product.img} alt={product.name} />
          </div>

          <div className="description">
          <h2>Price :</h2>
          <div className="price">Rs {product.price}.00</div>
            <h2>Features:</h2>

            <ul className="list-disc ml-5 text-sm text-gray-700">
              {Object.entries(product.feature).map(([key, value]) => (
                <li key={key}>
                  <strong>{key.replace(/([A-Z])/g, " $1").trim()}:</strong> {value}
                </li>
              ))}
            </ul>

            <p>{product.desc}</p>

            <div className="rate-single">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="fa fa-star"></i>
              ))}
            </div>

            <div className="discount-message">
              🎯 Currently it's <strong>{product.discount}% Off</strong> but not for long!
            </div>

            {/* Buttons aligned side by side with same style */}
            <div className="btn-row">
              <button
                onClick={() => navigate(-1)}
                className="btn same-style btn1"
              >
               <i className="fa fa-arrow-left"></i> Back
              </button>

              <button
                onClick={() => addToCart(product)}
                className="btn same-style"
              >
                <i className="fa fa-cart-plus"></i> Add To Cart
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Singleproduct;
