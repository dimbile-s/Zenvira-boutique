
import React, { useState } from "react";
import "./AariRegister.css";

function AariRegister() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    whatsapp: "",
    address: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="aari-success">
        <h1>✓</h1>
        <h2>Submitted Successfully!</h2>
        <p>
          Thank you for registering for our Aari Class.
        </p>
      </div>
    );
  }

  return (
    <div className="aari-register-page">

      <div className="aari-register-box">

        <h1>Aari Class Registration</h1>

        <p>Fill in your details to join our Aari Class.</p>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            pattern="[0-9]{10}"
            maxLength="10"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>WhatsApp Number</label>
          <input
            type="tel"
            name="whatsapp"
            placeholder="Enter your WhatsApp number"
            pattern="[0-9]{10}"
            maxLength="10"
            value={formData.whatsapp}
            onChange={handleChange}
            required
          />

          <label>Address</label>
          <textarea
            name="address"
            placeholder="Enter your full address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            required
          />

          <button type="submit">
            Submit
          </button>

        </form>

      </div>

    </div>
  );
}

export default AariRegister;
