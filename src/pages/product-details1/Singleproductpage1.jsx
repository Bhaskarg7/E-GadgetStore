import React from "react";
import Singleproduct from "../../components/Singleproduct/Singleproduct";
import Footer from "../../components/Footer/Footer";
import Header1 from "../../components/Header1/Header1";

const Singleproductpage1 = ({ allProductsData, cartItems, addToCart }) => {
  return (
    <>
      <Header1 cartItems={cartItems} />
      <Singleproduct allProductsData={allProductsData} addToCart={addToCart} />
      <Footer />
    </>
  );
};

export default Singleproductpage1;
