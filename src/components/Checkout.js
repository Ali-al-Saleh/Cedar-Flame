import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Checkout.css";

function Checkout({ cart = [], mode }) {
  const navigate = useNavigate();

  // Calculate Totals safely
  const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const deliveryFee = mode === "delivery" ? 2.0 : 0;
  const total = subtotal + deliveryFee;

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    deliveryNotes: "", 
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    alert(`Thank you, ${formData.fullName}! \n\nYour order has been placed successfully.\nTotal: $${total.toFixed(2)}\n\nWe will contact you at ${formData.phone} shortly.`);
    
    navigate("/"); 
  };

  return (
    <div className="page checkoutPage">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-container">
        
        <div className="checkout-form-section">
          <h2 className="section-title">Contact Details</h2>
          <form className="checkout-form" onSubmit={handleSubmit}>
            
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {mode === "delivery" && (
              <>
                <div className="form-group">
                  <label htmlFor="city">City / Area</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Full Address</label>
                  <textarea
                    id="address"
                    name="address"
                    rows="2"
                    placeholder="Street, Building, Floor..."
                    value={formData.address}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryNotes">Note for Driver / Restaurant</label>
                  <textarea
                    id="deliveryNotes"
                    name="deliveryNotes"
                    rows="2"
                    placeholder="e.g. Gate code is 1234, extra napkins please..."
                    value={formData.deliveryNotes}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </>
            )}

            <button type="submit" className="btn-primary place-order-btn">
              Confirm Order
            </button>
          </form>
        </div>

        <div className="checkout-summary-section">
          <div className="receipt-card">
            <h3 className="receipt-header">Order Summary</h3>
            
            <div className="receipt-items">
              {cart.map((item, index) => (
                <div key={index} className="receipt-item-container">
                  <div className="receipt-item">
                    <span className="receipt-item-name">
                      {item.quantity || 1}x {item.name}
                    </span>
                    <span className="receipt-item-price">
                      ${(item.price * (item.quantity || 1)).toFixed(2)}
                    </span>
                  </div>
                  {item.note && (
                    <div className="receipt-item-note">
                      Note: {item.note}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="receipt-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>

            <div className="receipt-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            
            <div className="receipt-shine"></div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Checkout;