import React from "react";
import categoryData from "./categoryData";
import{Link} from "react-router-dom"
const Categories = () => {
  return (
    <div className="category">
      {categoryData.map((category, index) => {
        return (
          <div className="box-category box f_flex" key={index}>
            <img src={category.categoryImg} alt="no img" />
            <span> <Link aria-label="All Products"
                className="link-hover"
                to="/all-products">{category.categoryName}</Link></span>
          </div>
        );
      })}
    </div>
  );
};

export default Categories;
