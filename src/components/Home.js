import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./styles/App.css";

import burgerImg from "../images/cheeseburger.jpg"; 
import steakImg from "../images/mixed-grill.jpg"; 
import dessertImg from "../images/cheesecake.jpg"; 

const highlights = [
  {
    title: "Cedar Flame Mixed Grill",
    desc: "Our signature platter with lamb, kafta, and tawouk.",
    price: "$18.50",
    image: steakImg, 
  },
  {
    title: "Classic Cheeseburger",
    desc: "Angus beef patty with melted cheddar and secret sauce.",
    price: "$14.90",
    image: burgerImg,
  },
  {
    title: "New York Cheesecake",
    desc: "Rich, creamy, and topped with fresh strawberry compote.",
    price: "$7.50",
    image: dessertImg,
  },
];

function Home({ mode }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % highlights.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const serviceText =
    mode === "dine-in"
      ? "Tonight we’re set for cozy dine-in service."
      : "Delivery is ready – build your order and we’ll bring the fire to you.";

  return (
    <div className="page homePage">
      
      <div className="embers-container">
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
        <div className="ember"></div>
      </div>

      <section className="hero">
        <div className="hero-text">
          <p className="hero-kicker">Grill-house · Beirut</p>

          <h1 className="hero-title">Wood-fired comfort, every night.</h1>

          <p className="hero-lead">
            At Cedar Flame, every plate starts with fire – grilled specialties,
            fresh salads, pasta, seafood and desserts in a warm, relaxed
            setting. Whether you dine in or order delivery, we want every meal
            to feel special.
          </p>

          <p className="hero-service">{serviceText}</p>

          <div className="hero-actions">
            <Link to="/menu" className="btn-primary">
              View menu
            </Link>
            <Link to="/about" className="btn-ghost">
              About Cedar Flame
            </Link>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-block">
              <span className="hero-meta-label">Opening hours</span>
              <span>Daily · 12:00 – 23:30</span>
            </div>
            <div className="hero-meta-block">
              <span className="hero-meta-label">Delivery</span>
              <span>Available across Beirut</span>
            </div>
          </div>

          <div className="hero-tags">
            <span className="hero-pill">Grilled platters</span>
            <span className="hero-pill">Family sharing meals</span>
            <span className="hero-pill">Evening delivery</span>
          </div>

          <div className="features-strip">
            <div className="feature-item">
              <span className="feature-icon">🔥</span>
              <span>Wood Fired</span>
            </div>
            <div className="feature-line"></div>
            <div className="feature-item">
              <span className="feature-icon">🌿</span>
              <span>Fresh Daily</span>
            </div>
            <div className="feature-line"></div>
            <div className="feature-item">
              <span className="feature-icon">⚡</span>
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>

        <div className="hero-visuals">
          <div className="hero-card-slider">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`slide ${index === currentSlide ? "active" : ""}`}
              >
                <div className="slide-image-container">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="slide-img"
                  />
                </div>

                <div className="slide-content">
                  <span className="slide-tag">Highlight of the day</span>
                  <div className="slide-header">
                    <h3>{item.title}</h3>
                    <span className="slide-price">{item.price}</span>
                  </div>
                  <p className="slide-desc">{item.desc}</p>
                </div>
              </div>
            ))}

            <div className="slide-dots">
              {highlights.map((_, idx) => (
                <span
                  key={idx}
                  className={`dot ${idx === currentSlide ? "active" : ""}`}
                  onClick={() => setCurrentSlide(idx)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;