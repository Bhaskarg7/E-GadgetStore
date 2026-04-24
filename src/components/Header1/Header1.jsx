import React from "react";
import "./Header1.css";
import Search1 from "./Search1";

const Header1 = ({ cartItems }) => {
  return (
    <>
      <Search1 cartItems={cartItems} />
    </>
  );
};

export default Header1;
