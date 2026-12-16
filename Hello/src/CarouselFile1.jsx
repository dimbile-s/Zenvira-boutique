import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './CarouselFile1.css'

function CarouselFile1() {
  return (
    <div
      id="myCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="8000"
      data-bs-pause="hover"
    >

      {/* Indicators */}
      <div className="carousel-indicators">

        <button
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide-to="0"
          className="active"
        ></button>

        <button
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide-to="1"
        ></button>

        <button
          type="button"
          data-bs-target="#myCarousel"
          data-bs-slide-to="2"
        ></button>

      </div>

      {/* Carousel Images */}
      <div className="carousel-inner">

        {/* Slide 0 */}
        <div className="carousel-item active">
          <img
  src="/src/assets/drap.jpg"
  className="d-block w-100"
  alt="drap"
/>
        </div>

        {/* Slide 1 */}
        <div className="carousel-item">
         <img
  src="/src/assets/nail.jpg"
  className="d-block w-100"
  alt="nail"
/>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img
  src="/src/assets/Design.jpg"
  className="d-block w-100"
  alt="Design"
/>
        </div>

      </div>

      {/* Previous Button */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#myCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      {/* Next Button */}
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#myCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  )
}

export default CarouselFile1