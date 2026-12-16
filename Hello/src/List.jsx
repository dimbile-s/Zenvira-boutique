
import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

import "./Nav.css";

import Dropdown from "./Dropdown";
import CourseDetails from "./CourseDetails";
import Search from "./Search";
import Home from "./Home";
import About from "./About";
import Product from "./Product";
import Contact from "./Contact";
import CartMain from "./CartMain";
import CategoryProducts from "./CategoryProducts";

import AariClass from "./AariClass";
import AariRegister from "./AariRegister";

import CoursePage from "./CoursePage";
import CourseRegister from "./CourseRegister";

import PrivacyPolicy from "./PrivacyPolicy";
import Services from "./Services";

function List() {

  const [cart, setCart] = useState([]);

  const location = useLocation();

  // Scroll to the selected section
  useEffect(() => {

    if (location.pathname === "/" && location.hash) {

      const id = location.hash.substring(1);

      requestAnimationFrame(() => {

        const section = document.getElementById(id);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }

      });

    }

  }, [location.pathname, location.hash]);


  // Add products to cart
  const addToCart = (item) => {

    setCart((oldCart) => {

      const existing = oldCart.find(
        (product) => product.id === item.id
      );

      if (existing) {

        return oldCart.map((product) =>
          product.id === item.id
            ? {
                ...product,
                quantity: product.quantity + 1
              }
            : product
        );

      }

      return [
        ...oldCart,
        {
          ...item,
          quantity: 1
        }
      ];

    });

  };


  // Calculate cart quantity
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );


  return (

    <>

      {/* NAVIGATION BAR */}

      <nav className="zen-main-nav">

        <ul className="zen-nav-links">

          <li>
            <Link to="/#home">Home</Link>
          </li>

          <li>
            <Link to="/#about">About</Link>
          </li>

          <li>
            <Link to="/#product">Product</Link>
          </li>

          <Dropdown />

          <li>
            <Link to="/#contact">Contact</Link>
          </li>

        </ul>

        <Search />

        <Link to="/cart" className="zen-nav-cart">
          🛒 Cart ({cartCount})
        </Link>

      </nav>


      {/* WEBSITE ROUTES */}

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={
            <>

              <section id="home">
                <Home />
              </section>

              <section id="about">
                <About />
              </section>

              <section id="product">
                <Product addToCart={addToCart} />
              </section>

              <section id="contact">
                <Contact />
              </section>

            </>
          }
        />


        {/* CART PAGE */}

        <Route
          path="/cart"
          element={
            <CartMain
              cart={cart}
              setCart={setCart}
            />
          }
        />


        {/* CATEGORY PRODUCTS PAGE */}

        <Route
          path="/category/:id"
          element={
            <CategoryProducts
              addToCart={addToCart}
            />
          }
        />


        {/* AARI CLASS PAGE */}

        <Route
          path="/courses/aari-class"
          element={<AariClass />}
        />


        {/* AARI REGISTRATION PAGE */}

        <Route
          path="/aari-register"
          element={<AariRegister />}
        />


        {/* TAILORING, EMBROIDERY AND FASHION DESIGNING */}

        <Route
          path="/course/:courseName"
          element={<CoursePage />}
        />


        {/* COURSE REGISTRATION PAGE */}

        <Route
          path="/course-register/:courseName"
          element={<CourseRegister />}
        />


        {/* EXISTING COURSE DETAILS PAGE */}

        <Route
          path="/courses/:courseName"
          element={<CourseDetails />}
        />


        {/* PRIVACY POLICY PAGE */}

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />


        {/* SERVICES PAGE */}

        <Route
          path="/services"
          element={<Services />}
        />

      </Routes>


      {/* FLOATING WHATSAPP ICON */}

      <a
        href="https://wa.me/919653728167"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp />
      </a>

    </>

  );

}

export default List;
