import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faTags, faUser } from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import { CartContext } from "../Store/Cart-Context";


export default function Header() {
  const {totalQuantity} =useContext(CartContext)

  return (
    
    <header className="sticky-top">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary py-3">
        <div className="container">
          {/* Brand/Logo */}
          <a href="/" className="navbar-brand d-flex align-items-center me-4">
            <FontAwesomeIcon icon={faTags} className="me-2 fs-4" />
            <span className="fw-bold fs-4">TechNest</span>
          </a>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <NavLink className="nav-link " aria-current="page" to="/home">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  Contact
                </NavLink>
              </li>
            </ul>

            {/* Right-aligned Icons */}
            <div className="d-flex align-items-center">
              <Link to="/cart" className="btn btn-outline-light me-3 position-relative">
                <FontAwesomeIcon icon={faShoppingCart} className="fs-5" />
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {totalQuantity}
                </span>
              </Link>
              <NavLink to="/login" className="btn btn-light text-primary">
                <FontAwesomeIcon icon={faUser} className="me-2" />
                Login
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}