import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../images/cidar-flame.png"; 

function ModeSelect({ setMode }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (setMode) {
      setMode(null);
    }
  }, [setMode]);

  const handleDineIn = () => {
    if (setMode) {
      setMode("dine-in");
      navigate("/");
    }
  };

  const handleDelivery = () => {
    if (setMode) {
      setMode("delivery");
      navigate("/");
    }
  };

  return (
    <div className="mode-page">
      <div className="mode-inner">
        
        <div className="logo-container">
          <img
            className="mode-logo"
            src={logo}
            alt="Cidar Flame logo"
          />
        </div>

        <h1 className="mode-title">Welcome to Cedar Flame</h1>
        <p className="mode-subtitle">
          Choose how you would like to enjoy your meal today.
        </p>

        <div className="mode-cards">
          <button type="button" className="mode-card" onClick={handleDineIn}>
            <span className="mode-chip">Inside the restaurant</span>
            <h2 className="mode-card-title">🍽️ Dine-in</h2>
            <p className="mode-card-text">
              Explore the menu, check today&apos;s specials and enjoy your meal
              in our cozy dining area.
            </p>
            <span className="mode-card-link">View dine-in menu →</span>
          </button>
          <button
            type="button"
            className="mode-card mode-card--accent"
            onClick={handleDelivery}
          >
            <span className="mode-chip">Delivered to you</span>
            <h2 className="mode-card-title">🚚 Delivery</h2>
            <p className="mode-card-text">
              Build your order, add notes for every item and have it brought
              straight to your door.
            </p>
            <span className="mode-card-link">Start delivery order →</span>
          </button>
        </div>

        <p className="mode-note">
          Changed your mind later? Use the{" "}
          <strong>&quot;Change service&quot;</strong> button at the top of the
          page.
        </p>
      </div>
    </div>
  );
}

export default ModeSelect;