
import React from "react";
import { useNavigate } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "./Product.css";
import Animation from "./Animation";

// Import category images
import aari1 from "./assets/Aari work.jpg";
import makeup from "./assets/Makeuplook.jpg";
import saree from "./assets/Saree draping2.jpg";
import mehandhi from "./assets/Mehandhi.jpg";
import hairstyle from "./assets/Hairstyle.jpg";
import wedding from "./assets/Wedding outfit customization.jpg";
import frock from "./assets/Frock.jpg";
import earrings from "./assets/Earings.jpg";
import bangles from "./assets/Bangles.jpg";
import accessories from "./assets/Hair Accessories.jpg";
import dress from "./assets/Dress designing.jpg";
import nailart from "./assets/Nail Art.jpg";

function Product() {
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: "Aari Work", image: aari1 },
    { id: 2, name: "Makeup", image: makeup },
    { id: 3, name: "Saree Draping & Pre-pleating", image: saree },
    { id: 4, name: "Mehandhi", image: mehandhi },
    { id: 5, name: "Hairstyle", image: hairstyle },
    { id: 6, name: "Wedding Outfit Customization", image: wedding },
    { id: 7, name: "Kids Wear", image: frock },
    { id: 8, name: "Earrings", image: earrings },
    { id: 9, name: "Bangles", image: bangles },
    { id: 10, name: "Hair Accessories", image: accessories },
    { id: 11, name: "Dress Designing", image: dress },
    { id: 12, name: "Nail Art", image: nailart }
  ];

  return (
    <div className="zen-product-area">
      <section className="zen-products">
        <div className="container">

          <Animation>
            <h1 className="text-center">Zenvira Boutique</h1>

            <p className="text-center">
              Explore our beautiful boutique services and collections
            </p>
          </Animation>

          {/* CATEGORY CARDS */}

          <div className="row gx-4 gy-5">

            {categories.map((item) => (
              <div className="col-md-4 col-sm-6" key={item.id}>

                <Animation>
                  <div
                    className="zen-product-card category-card"
                    onClick={() => navigate(`/category/${item.id}`)}
                    style={{ cursor: "pointer" }}
                  >

                    <img src={item.image} alt={item.name} />

                    <div className="zen-product-info">
                      <h3>{item.name}</h3>
                    </div>

                  </div>
                </Animation>

              </div>
            ))}

          </div>

        </div>
      </section>
    </div>
  );
}

export default Product;
