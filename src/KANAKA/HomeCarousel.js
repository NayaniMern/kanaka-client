import React from "react";
import "./Home.css";
import main from "./assets/main.jpg";
import { NavLink } from "react-router-dom";

const HomeCarousel = () => {
  return (
    <div
      id="homeCarousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={main} alt="error" />

          <div className="carousel-caption custom-caption">
            <h1 className="banner-title">Elegance That Defines You</h1>
            <p className="banner-text">
              Discover timeless jewellery crafted with love, purity &
              perfection.
            </p>

            <div className="banner-buttons">
              <NavLink to="/about">
                <button className="btn btn-warning btn-lg fs-5 me-3">
                  Know More
                </button>
              </NavLink>

              <NavLink to="/collections">
                <button className="btn btn-outline-light fs-5 btn-lg">
                  View Collections
                </button>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCarousel;
