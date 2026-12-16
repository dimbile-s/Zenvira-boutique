
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Search.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import { categoryData } from "./CategoryProducts";

// Keep your existing products array for CartMain.jsx
export const products = [
  { id: 1, name: "Mehandhi", price: 1000 },
  { id: 2, name: "Bridal Makeup", price: 10000 },
  { id: 3, name: "Saree Draping", price: 3000 },
  { id: 4, name: "Hair Styling", price: 5000 },
  { id: 5, name: "Nail Art", price: 1500 },
  { id: 6, name: "Aari Work", price: 2500 },
  { id: 7, name: "Blouse Stitching", price: 1500 },
  { id: 8, name: "Magam Work", price: 4000 },
  { id: 9, name: "Dress Designing", price: 3000 },
  { id: 10, name: "Kids Wear Designing", price: 1200 },
  { id: 11, name: "Saree Pre-Pleating", price: 500 },
  { id: 12, name: "Customized Bangles", price: 800 },
  { id: 13, name: "Bridal Earrings", price: 1500 },
  { id: 14, name: "Hair Accessories", price: 700 },
  { id: 15, name: "Reception Makeup", price: 8000 },
  { id: 16, name: "Party Makeup", price: 4000 },
  { id: 17, name: "Engagement Makeup", price: 6000 },
  { id: 18, name: "Saree Fall and Pico", price: 300 },
  { id: 19, name: "Chudi Stitching", price: 1000 },
  { id: 20, name: "Lehenga Designing", price: 5000 },
  { id: 21, name: "Dupatta Designing", price: 1000 },
  { id: 22, name: "Flower Jewellery", price: 1200 },
  { id: 23, name: "Silk Thread Jewellery", price: 900 },
  { id: 24, name: "Terracotta Jewellery", price: 1000 },
];

// Get every product from all categories
const searchableProducts = Object.entries(categoryData).flatMap(
  ([categoryId, category]) => {

    const categoryProducts = category.products
      ? category.products
      : [...(category.girls || []), ...(category.boys || [])];

    return categoryProducts.map((item) => ({
      ...item,
      categoryId,
      categoryName: category.title
    }));
  }
);

function Search() {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredProducts = searchableProducts.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  // Open the correct category and product
  const openProduct = (product) => {

    navigate(
      `/category/${product.categoryId}?product=${encodeURIComponent(product.id)}`
    );

    setSearch("");
  };

  return (
    <div className="zen-search">

      <i className="bi bi-search search-icon"></i>

      <input
        type="text"
        className="form-control search-input"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search.trim() !== "" && (

        <div className="search-results">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <button
                type="button"
                className="search-result-item"
                key={product.id}
                onClick={() => openProduct(product)}
              >

                <span>
                  {product.name}
                  <small className="d-block">
                    {product.categoryName}
                  </small>
                </span>

                <strong>₹{product.price}</strong>

              </button>

            ))

          ) : (

            <p className="no-results">
              No products found
            </p>

          )}

        </div>
      )}

    </div>
  );
}

export default Search;
