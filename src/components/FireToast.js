import React from "react";
import "./styles/App.css"; 

function FireToast({ message, show }) {
  return (
    <div className={`fire-toast ${show ? "show" : ""}`} aria-live="polite">
      <span className="fire-icon">🔥</span>
      <span className="toast-message">{message}</span>
    </div>
  );
}

export default FireToast;