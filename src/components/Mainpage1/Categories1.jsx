import React from "react";
import categoryData from "../Mainpage/categoryData";
import{Link} from "react-router-dom"
const Categories1 = () => {
  return (
    <div className="category">
      {categoryData.map((category, index) => {
        return (
          <div className="box-category box f_flex" key={index}>
            <img src={category.categoryImg} alt="no img" />
            <span> <Link aria-label="All Products"
                className="link-hover"
                to="/all-products1">{category.categoryName}</Link></span>
          </div>
        );
      })}
    </div>
  );
};

export default Categories1;
