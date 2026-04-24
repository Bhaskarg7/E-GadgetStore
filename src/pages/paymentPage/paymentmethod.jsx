import React from "react";
import Footer from "../../components/Footer/Footer";
import Header1 from "../../components/Header1/Header1";
import StripeCheckoutWrapper from "../../components/Payment/Checkout";

const ContactPage2 = ({ cartItems }) => {
  return (
    <>
      <Header1 cartItems={cartItems} />
      {/* <Contact/> */}
      <StripeCheckoutWrapper/>
      <Footer/>
    </>
  );
};

export default ContactPage2;
