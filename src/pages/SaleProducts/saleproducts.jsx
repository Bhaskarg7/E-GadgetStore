import React from "react";
import Footer from "../../components/Footer/Footer";
import Header1 from "../../components/Header1/Header1";
import ProductForm from "../../components/acceptProduct/ProductForm";

const Sales = ({ cartItems}) => {
  return (
    <>
      <Header1 cartItems={cartItems} />
      <ProductForm/>
      <Footer />
    </>
  );
};

export default Sales;
