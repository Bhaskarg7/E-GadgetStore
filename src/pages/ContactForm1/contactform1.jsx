import React from "react";
import Contact from "../../components/contactUs/Contact";
import Footer from "../../components/Footer/Footer";
import Header1 from "../../components/Header1/Header1";

const ContactPage1 = ({ cartItems }) => {
  return (
    <>
      <Header1 cartItems={cartItems} />
      <Contact/>
      <Footer/>
    </>
  );
};

export default ContactPage1;
