
import React from "react";
import { useNavigate } from "react-router-dom";
import "./AariClass.css";
import aariClassImage from "./assets/dropdownaari.jpg";
import AariRegister from "./AariRegister";
import "./AariRegister.css";

function AariClass() {

  const navigate = useNavigate();

  return (
    <div className="aari-class-page">

      {/* AARI INTRODUCTION */}

      <section className="aari-intro">

        <div className="aari-intro-content">

          <h1>Aari Class</h1>

          <p>
            Learn beautiful Aari embroidery designs and
            traditional handwork.
          </p>

          <h3>What You Will Learn</h3>

          <ul>
            <li>Basic Aari Embroidery</li>
            <li>Blouse Embroidery Designs</li>
            <li>Thread Work</li>
            <li>Stone and Bead Work</li>
            <li>Advanced Designs</li>
          </ul>

        </div>

        <div className="aari-intro-image">
          <img src={aariClassImage} alt="Aari Class" />
        </div>

      </section>

      {/* JOIN NOW */}

      <section className="join-aari-class">

        <h2>Join Our Aari Class</h2>

        <p>
          Discover your creativity and learn beautiful
          embroidery techniques with us.
        </p>

        <h4>
          Start Your Aari Embroidery Journey Today!
        </h4>

        <button onClick={() => navigate("/aari-register")}>
          Join Now
        </button>

      </section>

      {/* WHATSAPP ICON */}

      <a
        href="https://wa.me/9845637290"
        className="aari-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <i className="bi bi-whatsapp"></i>
      </a>

    </div>
  );
}

export default AariClass;
