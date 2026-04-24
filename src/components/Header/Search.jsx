import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import CartDrawer from "./CartDrawer";


const Search = ({ cartItems }) => {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.section 
        className={`search ${isSticky ? "active glass" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="container c_flex">
          <div className="logo width">
            <Link aria-label="OnlineStore" to="/">
              <img src="/assets/main-logo/log.png" alt="" />
            </Link>
          </div>

          <div className="search-box f_flex">
            <i className="fa fa-search"></i>
            <input type="text" placeholder="Search here..." />
          </div>

        <div className="menu-items">
          <ul
            className={
              mobileMenu ? "nav-links-MobileMenu" : "link f_flex capitalize"
            }
            onClick={() => setMobileMenu(false)}
          >
            <li>
              <Link aria-label="Home" className="link-hover" to="/">
                Home
              </Link>
            </li>
            <li>
              <Link
                aria-label="All Products"
                className="link-hover"
                to="/all-products"
              >
                Products
              </Link>
            </li>
            <li>
              <Link aria-label="Contact Us" className="link-hover" to="/contact">ContactUs</Link>
            </li>
            {/* <li>
              <Link
                aria-label="Features"
                className="link-hover"
                to="/*"
              >
                Features
              </Link>
            </li> */}
          </ul>
        </div>
        <button
          aria-label="Menu bar"
          className="toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? (
            <i className="fas fa-times close home-btn"></i>
          ) : (
            <i className="fa fa-bars open"></i>
          )}
        </button>

          <div className="icon f_flex width">
            <button aria-label="Toggle Theme" onClick={toggleTheme} className="icon-circle" style={{background: 'transparent', border: 'none'}}>
              <i className={theme === 'dark' ? "fa fa-sun" : "fa fa-moon"}></i>
            </button>
            <Link aria-label="Login page" to="/login">
              <i className="fa fa-user icon-circle"></i>
            </Link>
            <div className="cart" onClick={() => setIsCartOpen(true)} style={{cursor: 'pointer'}}>
              <i className="fa fa-shopping-bag icon-circle"></i>
              <span>{cartItems?.length === 0 ? 0 : cartItems?.length}</span>
            </div>
          </div>
        </div>
      </motion.section>
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
      />
    </>
  );
};

export default Search;
