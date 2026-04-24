import React from "react";
import Header from "../../components/Header/Header";
import Contact from "../../components/contactUs/Contact";
import Footer from "../../components/Footer/Footer";

const ContactPage = ({ cartItems }) => {
  return (
    <>
      <Header cartItems={cartItems} />
      <Contact/>
      <Footer/>
    </>
  );
};

export default ContactPage;
