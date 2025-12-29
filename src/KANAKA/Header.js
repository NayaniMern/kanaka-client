import React, { useEffect, useState } from "react";
import logo from "./assets/Logo.png";
import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
const [count, setCount] = useState(0);

  const updateCartCount = () => {
    let bag = JSON.parse(localStorage.getItem("cart")) || [];
    setCount(bag.length);
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);

    return () =>
      window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  return (
    <header className="container-fluid p-0">
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <NavLink className="navbar-brand d-flex align-items-center" to="/">
            <img
              src={logo}
              style={{ width: "150px", height: "120px", objectFit: "center" }}
              alt="logo"
            />
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            style={{ backgroundColor: "#C49B2A" }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="offcanvas offcanvas-end" id="offcanvasNavbar">
            <div className="offcanvas-header">
              <h5 className="offcanvas-title">
                KANAKA <span>JEWELS</span>
              </h5>

              <button
                className="btn-close"
                data-bs-dismiss="offcanvas"
              ></button>
            </div>

            <div className="offcanvas-body d-flex justify-content-between align-items-center">
              <ul className="navbar-nav mx-auto gap-3 text-center">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">
                    Home
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/about">
                    About
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/collections">
                    Collections
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/gallery">
                    Gallery
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/contact">
                    Contact
                  </NavLink>
                </li>
              </ul>

              <div className="cart-section">
                <NavLink to="/cart" className="nav-link">
                  Cart ({count})
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
