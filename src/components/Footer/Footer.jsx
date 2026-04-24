import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="">
        <h2>About Us</h2>
        <ul>
          <li>Our Stories</li>
          <li>Terms & Conditions</li>
          <li>Privacy Policy</li>
        </ul>
      </div>
      <div className="">
        <h2>Customer Care</h2>
        <ul>
          <li>Help Center</li>
          <li>How To Buy</li>
          <li>Track Your Order</li>
          <li>Corporate & Bulk Purchasing</li>
          <li>Returns & Refunds</li>
        </ul>
      </div>
      <div className="">
        <h2>Contact Us</h2>
        <ul>
          <li className="contact-info-flex">
            Location :
            <a
              target="_blank"
              href="https://maps.app.goo.gl/8GogSMgzSm7nNxhQA"
              className="icon-flex phone-icon"
            >
              Office Nashik
            </a>
          </li>
          <li className="contact-info-flex">
            Email :
            <a
              target="_blank"
              href="mailto:egadgetstore25@gmail.com"
              className="icon-flex phone-icon"
            >
              egadgetstore25@gmail.com
            </a>
          </li>
          <li className="contact-info-flex">
            Phone :{" "}
            <a
              target="_blank"
              href="https://api.whatsapp.com"
              className="icon-flex phone-icon"
            >
              +919876543210
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
