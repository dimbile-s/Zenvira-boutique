
import React, { useEffect } from "react";
import {
  useParams,
  useNavigate,
  useSearchParams
} from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Product.css";
import Animation from "./Animation";

// Automatically load all JPG images
const imageFiles = import.meta.glob("./assets/*.jpg", {
  eager: true,
  import: "default"
});

// Get image using exact filename
const getImage = (name) => {
  return imageFiles[`./assets/${name}.jpg`];
};

// Create product lists
const makeProducts = (category, items) =>
  items.map(([name, price], index) => ({
    id: `${category}-${index + 1}`,
    name,
    price,
    image: getImage(name)
  }));

// All category products
export const categoryData = {

  // 1. Aari Work
  1: {
    title: "Aari Work Collection",
    products: makeProducts("aari", [
      ["Antique Zari Embroidery", 2500],
      ["3D Floral Aari", 2800],
      ["Peacock Aari", 3000],
      ["Floral Aari", 3200],
      ["Bridal Aari", 5000],
      ["Sardhoosi Aari", 3000],
      ["Stone Aari", 2000],
      ["Maggam Work", 3300],
      ["Sage Green Beadwork", 3600]
    ])
  },

  // 2. Makeup
  2: {
    title: "Makeup Collection",
    products: makeProducts("makeup", [
      ["Baby Shower Makeup", 3500],
      ["Bridal Makeup", 10000],
      ["Engagement Makeup", 4000],
      ["Glam Makeup", 5000],
      ["Haldi Makeup", 2500],
      ["Traditional Makeup", 4000]
    ])
  },

  // 3. Saree Draping
  3: {
    title: "Saree Draping & Pre-pleating",
    products: makeProducts("saree", [
      ["Half Saree Draping", 1500],
      ["Wedding Saree Draping", 3000],
      ["Kerala Saree Draping", 1000],
      ["Box Pre-pleating", 500],
      ["Wedding Saree Pre-pleating", 1000],
      ["Fluffy Pleating", 700],
      ["Hanger Folding", 500],
      ["Semi Fluffy Pleating", 600],
      ["Half Saree Pre-pleating", 800]
    ])
  },

  // 4. Mehandhi
  4: {
    title: "Mehandhi Collection",
    products: makeProducts("mehandhi", [
      ["Simple Mehandhi", 200],
      ["Front Hand Mehandhi", 500],
      ["Back Hand Mehandhi", 700],
      ["Bridal Mehandhi", 5000],
      ["Tiny Mehandhi Designs", 100],
      ["Peacock Mehandhi", 1000]
    ])
  },

  // 5. Hairstyle
  5: {
    title: "Hairstyle Collection",
    products: makeProducts("hairstyle", [
      ["Curls Hairstyle", 2000],
      ["South Indian Bridal Hairstyle", 4000],
      ["Floral Hairstyle", 3000],
      ["Fishtail Braid", 3500],
      ["Wavy Hairstyle", 2500],
      ["French Braid", 800],
      ["Rose Hairstyle", 4000],
      ["Lotus Theme Hairstyle", 5000],
      ["Engagement Hairstyle", 3000],
      ["Half up pony braid", 1000],
      ["Pony tail Hairstyle", 800],
      ["Bun Hairstyle", 1500]
    ])
  },

  // 6. Wedding Outfit
  6: {
    title: "Wedding Outfit Customization",
    products: makeProducts("wedding", [
      ["Aari Shirts", 2500],
      ["Bridal Wedding Gowns", 10000],
      ["Wedding coats for Men", 6000],
      ["Trendy Designs Customization", 3000],
      ["Traditional Customization for Women", 4000],
      ["Traditional Customization for Men", 4000],
      ["Matching Customization for Wedding", 5000],
      ["Lehenga Designs", 5000],
      ["Wedding Embroidery Customization", 6000]
    ])
  },

  // 7. Kids Wear
  7: {
    title: "Kids Wear Collection",

    girls: makeProducts("girls", [
      ["Pattu Pavadai", 1500],
      ["A Line frock", 1000],
      ["Half Saree", 2000],
      ["Sharara Set", 1800],
      ["Checked Frock", 900],
      ["Floral Frock", 1000],
      ["Layered Gown", 1800],
      ["Party Wear", 1500],
      ["Bow Frock", 1000],
      ["Top & Cargo Pants", 1200],
      ["Cotton Pattu Pavadai", 1300],
      ["Cream Designer Gown", 2000],
      ["Lehenga Choli", 1800],
      ["New year party wear", 1500],
      ["Ankara Christmas Dress", 1800]
    ]),

    boys: makeProducts("boys", [
      ["Shirt and Vesti", 1200],
      ["Striped Collar Shirt", 1000],
      ["Trendy Suits", 2000],
      ["Cargo Jeans", 1200],
      ["Cream Sherwani", 2500],
      ["Grey T-Shirt & Black Pants", 1000],
      ["Grey Waistcoat", 1500],
      ["Ombre Sweatshirt", 1200],
      ["Printed Tracksuit", 1500],
      ["Printed T-Shirts & Denim Shorts", 1000],
      ["Striped T-Shirt & Shorts", 1000],
      ["Teddy Hoodie", 1200],
      ["Trendy Wear", 1500],
      ["White T-Shirt & Black Pants", 1000],
      ["Shirt & Suspender Set", 1500]
    ])
  },

  // 8. Earrings
  8: {
    title: "Earrings Collection",
    products: makeProducts("earrings", [
      ["Antique Gold Earrings", 1500],
      ["Bridal Kaan Chain Earrings", 2900],
      ["Diamond Tassel Earrings", 5000],
      ["Chandbali Earrings", 1000],
      ["Ear Cuff", 600],
      ["Floral Pearl Earrings", 700],
      ["Oxidised Silver Jhumukas", 500],
      ["Pearl Drop Earrings", 600],
      ["Temple Jhumukas", 1000]
    ])
  },

  // 9. Bangles
  9: {
    title: "Bangles Collection",
    products: makeProducts("bangles", [
      ["3D Lotus Silk Thread Bangle", 1200],
      ["Antique Bangle", 800],
      ["Bridal Kundan Velvet Bangles", 1800],
      ["Gold-Plated Zircon", 1000],
      ["Kashmiri Glass Bangles", 500],
      ["Kemp Floral Bangles", 900],
      ["Lakshmi Bangles", 1200],
      ["Lily Crystal Glass Bangles", 1000],
      ["Silk Thread Bangles", 700],
      ["Traditional Bangles", 800],
      ["White AD Stone Antique Gold", 1200],
      ["Rose Gold Floral", 1000]
    ])
  },

  // 10. Hair Accessories
  10: {
    title: "Hair Accessories Collection",
    products: makeProducts("accessories", [
      ["Trendy Clips", 100],
      ["Handmade Bows", 250],
      ["Korean Style Hair Clip", 300],
      ["Rhinestone Camellia Hair Claw Clip", 400],
      ["Embellished Flower Hair Comb", 350],
      ["Simple Clip", 150],
      ["Chutty", 250],
      ["Traditional Festive Bun", 800],
      ["Bridal Hair Chain", 1000]
    ])
  },

  // 11. Dress Designing
  11: {
    title: "Dress Designing Collection",
    products: makeProducts("dress", [
      ["Trendy Designs", 2000],
      ["Short Kurtis", 1200],
      ["Sharara", 1800],
      ["Salwar Suit", 2000],
      ["Party Wearing", 2500],
      ["Maxi Dress", 1500],
      ["Lehanga", 3000],
      ["Kurta Sets", 1200],
      ["Anarkali", 1000]
    ])
  },

  // 12. Nail Art
  12: {
    title: "Nail Art Collection",
    products: makeProducts("nailart", [
      ["Acrylic Nail Art", 1500],
      ["Bridal Glitter Nails", 1200],
      ["Elegant Nude French Tip Nails", 800],
      ["Floral Nail Art", 1000],
      ["Matte Nail Art", 700],
      ["Ombre Glitter Nails", 1000],
      ["Rhinestone Nail Art", 1200],
      ["Korean Nail Art", 1000],
      ["Elegant Burgundy Almond Nails", 900]
    ])
  }
};

function CategoryProducts({ addToCart }) {

  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const selectedProduct = searchParams.get("product");

  const category = categoryData[id];

  // Scroll to searched product or category top
  useEffect(() => {

    if (selectedProduct) {

      const target = document.getElementById(
        `product-${selectedProduct}`
      );

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        return;
      }
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto"
    });

  }, [selectedProduct, id]);

  if (!category) {
    return (
      <h2 className="text-center mt-5">
        Category not found!
      </h2>
    );
  }

  // Add product to cart
  const handleOrder = (item) => {

    if (typeof addToCart === "function") {
      addToCart(item);
      navigate("/cart");
    } else {
      alert("Cart function is not available!");
    }

  };

  // Display animated product cards
  const renderProducts = (products) => (

    <div className="row g-4">

      {products.map((item) => (

        <div className="col-md-4 col-sm-6" key={item.id}>

          <Animation key={`${id}-${item.id}`}>

            <div
              className="zen-product-card"
              id={`product-${item.id}`}
            >

              {item.image ? (

                <img
                  src={item.image}
                  alt={item.name}
                />

              ) : (

                <div className="p-5 text-center">
                  Image not found: {item.name}.jpg
                </div>

              )}

              <div className="zen-product-info">

                <h3>{item.name}</h3>

                <h5>₹{item.price}</h5>

                <button onClick={() => handleOrder(item)}>
                  <i className="bi bi-cart-plus-fill"></i>
                  Add to Cart
                </button>

              </div>

            </div>

          </Animation>

        </div>

      ))}

    </div>
  );

  return (

    <div className="zen-product-area">

      <section className="zen-products">

        <div className="container">

          <Animation key={`heading-${id}`}>
            <h1 className="text-center">
              {category.title}
            </h1>

            <p className="text-center">
              Explore our beautiful collection
            </p>
          </Animation>

          {/* Kids Wear: Girls first, Boys below */}
          {id === "7" ? (

            <>

              <Animation key={`girls-${id}`}>
                <h2 className="text-center my-4">
                  Girls
                </h2>
              </Animation>

              {renderProducts(category.girls)}

              <Animation key={`boys-${id}`}>
                <h2 className="text-center my-5">
                  Boys
                </h2>
              </Animation>

              {renderProducts(category.boys)}

            </>

          ) : (

            renderProducts(category.products)

          )}

        </div>

      </section>

    </div>

  );
}

export default CategoryProducts;
