import React from "react";
import Slider from "./Slider1";
import "./Mainpage.css";
import Categories1 from "./Categories1";

const Mainpage1 = () => {
  return (
    <>
      <section className="main-page">
        <div className="container slider-container">
          <Categories1 />
          <Slider />
        </div>
      </section>
    </>
  );
};

export default Mainpage1;
