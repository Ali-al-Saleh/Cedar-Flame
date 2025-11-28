import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./styles/Cart.css";

function Cart({ 
  mode, 
  cart: cartItems = [],
  removeFromCart: onRemove,
  onClear, 
  onUpdateNote 
}) {
  const navigate = useNavigate();

  const itemsTotal = Array.isArray(cartItems) 
    ? cartItems.reduce((sum, item) => sum + item.price, 0) 
    : 0;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    navigate("/checkout");
  };

  // ------------ DINE-IN MODE (NO CART) ------------
  if (mode === "dine-in") {
    return (
      <div className="page cartPage">
        <h1 className="page-title">Cart</h1>
        <div className="cart-dinein-message">
          <p>
            The cart is only available for <strong>delivery</strong> orders.
          </p>
          <Link to="/menu" className="btn-primary">
            View menu
          </Link>
        </div>
      </div>
    );
  }

  // ------------ EMPTY CART STATE ------------
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="page cartPage">
        <div className="cart-empty">
          <div className="cart-empty-icon" aria-hidden="true">
            🍽️
          </div>

          <h1 className="page-title cart-empty-title">
            Your Cedar Flame cart is looking a little lonely…
          </h1>

          <p className="cart-empty-text">
            Looks like it&apos;s time to fill it with some wood-fired goodness.
          </p>

          <div className="cart-empty-actions">
            <Link to="/menu" className="btn-primary cart-empty-btn-main">
              Explore our menu
            </Link>
            <Link to="/" className="btn-ghost cart-empty-btn-secondary">
              Back to home
            </Link>
          </div>

          <p className="cart-empty-hint">
            Cart status: <span className="cart-empty-status">Empty</span>
          </p>

          <div className="cart-empty-best">
            <p className="cart-empty-best-title">
              While you&apos;re here, guests love:
            </p>
            <div className="cart-empty-best-grid">
              <span>🍟 Curly Fries</span>
              <span>🍔 Double Beef Burger</span>
              <span>🍫 Molten Lava Cake</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------------ CART WITH ITEMS ------------
  return (
    <div className="page cartPage">
      <h1 className="page-title">Your Cart</h1>

      <div className="cart-table-wrapper">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Modify</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item, index) => (
              <tr key={item.cartId}> 
                <td>{item.name}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>
                  <input
                    type="text"
                    className="cart-note-input"
                    placeholder="Add notes..."
                    value={item.note || ""}
                    onChange={(e) => {
                      if(onUpdateNote) onUpdateNote(index, e.target.value)
                    }}
                  />
                </td>
                <td>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => onRemove && onRemove(index)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          Items total: <span>${itemsTotal.toFixed(2)}</span>
        </div>

        <div className="cart-actions">
          <button
            type="button"
            className="btn-ghost cart-clear-btn"
            onClick={() => onClear && onClear()}
          >
            Clear cart
          </button>
          <button
            type="button"
            className="btn-primary cart-checkout-btn"
            onClick={handleCheckout}
            aria-label={`Checkout, total $${itemsTotal.toFixed(2)}`}
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;