import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./styles/NavBar.css";

import logo from "../images/cidar-flame.png";

function NavBar({ cart = [], mode }) {
  const isDelivery = mode === "delivery";
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cart]);

  // CALCULATE TOTAL ITEMS
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <nav className={"navbar" + (scrolled ? " navbar-scrolled" : "")}>
      <div className="navbar-inner">
        
        <Link to="/" className="navbar-logo">
          <img
            src={logo}
            alt="Cedar Flame"
            className="navbar-logo-img"
          />
          <div className="navbar-title-text">
            <div className="navbar-title">Cedar Flame</div>
            <div className="navbar-subtitle">
              Where every flavor starts with fire
            </div>
          </div>
        </Link>
        <div className="navbar-right">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
          <Link to="/menu" className={location.pathname === "/menu" ? "active" : ""}>Menu</Link>
          <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link>
          <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>Contact</Link>

          {isDelivery && (
            <Link
              to="/cart"
              className={`navbar-cart ${pulse ? "navbar-cart-pulse" : ""}`}
            >
              Cart ({totalItems})
            </Link>
          )}
          <span className="navbar-mode">
            Service: <strong>{isDelivery ? "Delivery" : "Dine-in"}</strong>
          </span>

          <Link to="/mode-select">
            <button type="button" className="navbar-change-service">
              Change service
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;