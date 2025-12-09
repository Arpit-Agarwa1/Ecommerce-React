import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About Us</h1>
        <p className="about-text">
          Welcome to <strong>Sunerii</strong>, your one-stop destination for
          high-quality fashion and lifestyle products. We aim to provide premium
          products at affordable prices with a seamless shopping experience.
        </p>

        <h2>Our Mission</h2>
        <p className="about-text">
          Our mission is to make online shopping easy, reliable, and enjoyable.
          We focus on customer satisfaction and quality service.
        </p>

        <h2>Why Choose Us?</h2>
        <ul className="about-list">
          <li>✔ Premium quality products</li>
          <li>✔ Fast & secure delivery</li>
          <li>✔ 24/7 customer support</li>
          <li>✔ Easy return and refund policy</li>
        </ul>

        <h2>Contact Us</h2>
        <p className="about-text">
          📧 Email: support@sunerii.com
          <br />
          📍 Location: Jaipur, Rajasthan, India
        </p>
      </div>
    </div>
  );
}
