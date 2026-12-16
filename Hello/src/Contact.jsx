
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';

import footerLogo from './assets/Zen-vira-logo.jpg';
import './Contact.css';

function Contact() {
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!subscribeEmail.trim()) {
      return;
    }

    setMessage("Thank you for subscribing!");
    setSubscribeEmail("");
  };

  return (
    <footer className="Zen-footer">
      <div className="container">
        <div className="row g-4">

          {/* LOGO */}
          <div className="col-lg-2 col-md-4">
            <img
              src={footerLogo}
              alt="Zenvira Boutique"
              className="img-fluid mb-3"
              width="200"
            />
          </div>

          {/* ABOUT */}
          <div className="col-lg-2 col-md-4">
            <h3>Zenvira Boutique</h3>

            <a href="/#about" className="footer-link">About us</a>
            <a href="/#product" className="footer-link">Categories</a>
            <a href="/#home" className="footer-link">My Account</a>
          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-2 col-md-4">
            <h4>Quick Links</h4>

            <a href="/#home" className="footer-link">Home</a>
            <a href="/#contact" className="footer-link">Contact</a>

            <Link to="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>

            <Link to="/services" className="footer-link">
              Services
            </Link>
          </div>

          {/* CONTACT DETAILS */}
          <div className="col-lg-3 col-md-6">
            <h4>Contact Us</h4>

            <p><FaPhone /> +91 9653728167</p>
            <p><FaEnvelope /> zenviraboutique@gmail.com</p>
            <p><FaMapMarkerAlt /> 123 Main Street, Nagercoil, India</p>

            <div className="social-icons">
              <FaFacebook />
              <FaInstagram />
              <FaTwitter />
              <FaYoutube />
            </div>
          </div>

          {/* SUBSCRIBE */}
          <div className="col-lg-3 col-md-6">
            <h4>Subscribe to Our Emails</h4>

            <form
              className="subscribe-form"
              onSubmit={handleSubscribe}
            >
              <input
                type="email"
                placeholder="Email"
                value={subscribeEmail}
                onChange={(e) => {
                  setSubscribeEmail(e.target.value);
                  setMessage("");
                }}
                required
              />

              <button type="submit">Subscribe</button>
            </form>

            {message && (
              <p className="subscribe-message">{message}</p>
            )}
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          Copyright © 2026 Zenvira Boutique. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Contact;
