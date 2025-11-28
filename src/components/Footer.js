import React from "react";
import { Link } from "react-router-dom";
import "./styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col brand-col">
          <h2 className="footer-logo">Cedar Flame</h2>
          <p className="footer-tagline">
            Authentic wood-fired flavors in the heart of Beirut.
          </p>
          <div className="footer-socials">
            <span className="social-icon">IG</span>
            <span className="social-icon">FB</span>
            <span className="social-icon">TW</span>
          </div>
        </div>

        <div className="footer-col links-col">
          <h3>Explore</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Our Menu</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/mode-select">Change Service</Link></li>
          </ul>
        </div>

        <div className="footer-col info-col">
          <h3>Visit Us</h3>
          <p>Hamra Street, Beirut, Lebanon</p>
          <p className="footer-phone">+961 1 234 567</p>
          
          <div className="footer-hours">
            <span>Daily:</span> 12:00 PM - 11:30 PM
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Cedar Flame. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;