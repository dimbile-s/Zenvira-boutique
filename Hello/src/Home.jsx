
import React from "react";
import zenviraImage from "./assets/Zenvira.jpg";

function Home() {
  return (
    <div className="banner">

      <img src={zenviraImage} alt="Zenvira" />

      <div className="banner-content">

        <a href="#product" className="shop-now-btn">
          SHOP NOW
        </a>

      </div>

    </div>
  );
}

export default Home;
