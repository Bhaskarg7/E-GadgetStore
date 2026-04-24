import React from "react";
import Allproducts from "../../components/Allproducts/Allproducts";
import Footer from "../../components/Footer/Footer";
import Header1 from "../../components/Header1/Header1";
import Allproducts1 from "../../components/acceptProduct/ProductList";
import Allproduct1 from "../../components/Allproducts1/Allproducts1";

const Allproductspage1 = ({ cartItems, allProductsData, addToCart }) => {
  return (
    <>
      <Header1 cartItems={cartItems} />
      <Allproduct1 allProductsData={allProductsData} addToCart={addToCart} />
      <Allproducts1 addToCart={addToCart} />
      <Footer />
    </>
  );
};

export default Allproductspage1;
