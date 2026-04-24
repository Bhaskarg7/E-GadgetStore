import React from "react";
import Footer from "../../components/Footer/Footer";
import Header1 from "../../components/Header1/Header1";
import CheckoutPage from "../../components/Cart/CheckoutPage";
import ContactPage1 from "../ContactForm1/contactform1";

const ContactPage3 = ({ cartItems }) => {
  return (
    <>
      <Header1 cartItems={cartItems} />
      {/* <ContactPage1/> */}
      <CheckoutPage/>
      <Footer/>
    </>
  );
};

export default ContactPage3;
