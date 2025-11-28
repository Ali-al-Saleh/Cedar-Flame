import React, { useState } from "react";
import "./styles/Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you " + form.name + ", we received your message.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="page contactPage">
      <h1 className="page-title">Contact Us</h1>

      <div className="contact-layout">
        <div className="contact-map-area">
          <div className="contact-map-overlay">
            <div className="contact-map-text">
              <h2>Visit or reach us</h2>
              <p>
                Cedar Flame · Beirut<br />
                Open daily · 12:00 – 23:30
              </p>
              <p>
                Phone: <strong>+961 01 234 567</strong>
                <br />
                Email: <strong>info@cedarflame.com</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={form.name}
              placeholder="Enter full name..."
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              placeholder="Enter email..."
              onChange={handleChange}
              required
            />

            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              name="message"
              value={form.message}
              placeholder="Enter message..."
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
