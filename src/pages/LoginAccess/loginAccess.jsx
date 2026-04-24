import React from "react";
import Newarrivals from "../../components/Newarrivals/Newarrivals";
import Footer from "../../components/Footer/Footer";
import Discount from "../../components/Discount/Discount";
import Flashdeals from "../../components/FlashDeals/Flashdeals";
import TopCategories from "../../components/TopCategories/TopCategories";
import Features from "../../components/Features/Features";
import Reviews from "../../components/Reviews/Reviews";
import Header1 from "../../components/Header1/Header1";
import Mainpage1 from "../../components/Mainpage1/Mainpage1";

const Loginaccess = ({ productItems, addToCart, cartItems, shopItems }) => {
  return (
    <>
      <Header1 cartItems={cartItems} />
      <Mainpage1 />
      <Flashdeals productItems={productItems} addToCart={addToCart} />
      <TopCategories />
      <Newarrivals />
      <Discount />
      <Reviews/>
      <Features />
      <Footer />
    </>
  );
};

export default Loginaccess;
