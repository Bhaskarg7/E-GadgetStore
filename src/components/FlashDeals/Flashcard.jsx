import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Slider from "react-slick";
import { motion, AnimatePresence } from "framer-motion";
import QuickViewModal from "../QuickViewModal";


// setting up arrows to display next and previous arrows and make them work
const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="control-btn" onClick={onClick}>
      <button aria-label="Next slide" className="next">
        <i className="fa fa-long-arrow-alt-right"></i>
      </button>
    </div>
  );
};
const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="control-btn" onClick={onClick}>
      <button aria-label="Previous slide" className="prev">
        <i className="fa fa-long-arrow-alt-left"></i>
      </button>
    </div>
  );
};

const Flashcard = ({ productItems, addToCart }) => {
  const [count, setCount] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const increment = () => {
    setCount(count + 1);
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 5,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 4,
          dots: true, // Show dots on smaller screens
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          dots: true, // Show dots on smaller screens
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          dots: true, // Show dots on smaller screens
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          dots: true, // Show dots on even smaller screens
        },
      },
    ],
  };
  return (
    <>
      {/* Used the react-slick-slider to make a fast and effective slider for the page */}
      <Slider {...settings}>
        {productItems.map((product, index) => {
          // mapping throught the array of data and using objects in the array to use in the page
          return (
            <div className="box" key={index}>
              <motion.div 
                className="product"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="img" style={{ position: 'relative', overflow: 'hidden' }}>
                  <span className="discount">{product.discount}% Off</span>
                  <motion.img 
                    src={product.img} 
                    alt="" 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="product-like">
                    <label>{count}</label> <br />
                    <motion.i 
                      className="fa-solid fa-heart" 
                      onClick={increment}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.8 }}
                      style={{ color: count > 0 ? 'var(--color-primary)' : 'var(--color-text-muted)' }}
                    ></motion.i>
                  </div>
                  
                  {/* Quick View Button overlay */}
                  <motion.div 
                    className="quick-view-overlay-btn"
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    style={{
                      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'rgba(0,0,0,0.3)', opacity: 0, transition: '0.3s'
                    }}
                  >
                    <button 
                      className="btn-primary" 
                      onClick={() => setQuickViewProduct(product)}
                      style={{ padding: '8px 16px', fontSize: '14px' }}
                    >
                      Quick View
                    </button>
                  </motion.div>
                </div>
                <div className="product-details">
                  <Link to={`/all-products/${product.id}`}>
                    <h3 className="truncate">{product.name}</h3>
                  </Link>
                  <div className="rate">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                  </div>
                  <div className="price">
                    <h4>${product.price}.00</h4>
                    <motion.button
                      aria-label="Add to cart"
                      onClick={() => addToCart(product)}
                      whileHover={{ scale: 1.1, backgroundColor: 'var(--color-primary)', color: '#fff' }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <i className="fa fa-plus"></i> 
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </Slider>
      
      <QuickViewModal 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
        product={quickViewProduct}
        addToCart={addToCart}
      />
    </>
  );
};

export default Flashcard;
