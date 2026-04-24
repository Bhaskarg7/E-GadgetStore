import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";


const Search1 = ({ cartItems }) => {
  window.addEventListener("scroll", function () {
    const search = document.querySelector(".search");
    search.classList.toggle("active", window.scrollY > 100);
  });
   const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <section className="search">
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
              <Link aria-label="Home" className="link-hover" to="/home">
                Home
              </Link>
            </li>
            <li>
              <Link
                aria-label="All Products"
                className="link-hover"
                to="/all-products1"
              >
                Products
              </Link>
            </li>
            <li>
              <Link aria-label="Contact Us" className="link-hover" to="/contact1">ContactUs</Link>
            </li>
            <li>
              <Link
                aria-label="Features"
                className="link-hover"
                to="/Sale"
              >
                SaleProducts
              </Link>
            </li>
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
          <Link aria-label="Logout" to="/login">
          <i className="fa fa-sign-out icon-circle log1"></i> 
          </Link>

            <div className="cart">
              <Link to="/cart">
                <i className="fa fa-shopping-bag icon-circle log2"></i>
                <span>{cartItems.length === 0 ? 0 : cartItems.length}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Search1;
