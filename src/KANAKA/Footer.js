import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const Footer = () => {
  return (
    <footer className="footer-container text-center pt-5">
      <div className="container">

        <div className="row">

        
          <div className="col-lg-4 col-md-6 mb-4">
            <h2 className="footer-logo">KanakA <span>Jewels</span></h2>
            <p className="footer-desc">
              Elegant. Timeless. Handcrafted to perfection.  
              Discover premium jewellery designed for modern luxury.
            </p>

          
            <div className="footer-social mt-3">
              <i className="bi bi-facebook me-3"></i>
              <i className="bi bi-instagram me-3"></i>
              <i className="bi bi-youtube me-3"></i>
            </div>
          </div>

          
          <div className="col-lg-2 col-md-3 mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/collections">Collections</NavLink></li>
              <li><NavLink to="/gallery">Gallery</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
          </div>

         
          <div className="col-lg-3 col-md-3 mb-4">
            <h5 className="footer-title">Support</h5>
            <ul className="footer-links">
              <li>Shipping Policy</li>
              <li>Return Policy</li>
              <li>Jewellery Care</li>
              <li>FAQs</li>
            </ul>
          </div>

         
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="footer-title">Contact Us</h5>

            <p className="footer-contact">
              <i className="bi bi-geo-alt-fill"></i> Hyderabad, Telangana
            </p>
            <p className="footer-contact">
              <i className="bi bi-telephone-fill"></i> +91 98765 43210
            </p>
            <p className="footer-contact">
              <i className="bi bi-envelope-fill"></i> contact@kanakajewels.com
            </p>
          </div>
        </div>

  
        <div className="footer-bottom text-center mt-4 pt-3">
          <p> &copy; 2025 KanakA Jewels. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
