import React from 'react'
import CarouselFile1 from './CarouselFile1'
import 'bootstrap/dist/css/bootstrap.min.css'

function About() {
  return (
    <div className="container-fluid p-4">

      {/* Boutique content at the top */}
      <div className="text-center mb-4">
        <h1 className="fw-bold">
          Welcome to Zenvira Boutique
        </h1>

        <h3 className="mt-3">
          Discover Your Dream Style
        </h3>

        <p className="mt-3">
          Welcome to Zenvira Boutique! We bring beauty,
          creativity and elegance together to make your
          special occasions memorable.
        </p>

        <p>
          We offer bridal makeup, reception makeup,
          party makeup, engagement makeup, mehandhi,
          hair styling, aari work and saree draping.
        </p>

        <p>
          Our aim is to make every customer feel special
          with beautiful designs and quality services.
        </p>
      </div>

      {/* Carousel below the content */}
      <div className="w-100">
        <CarouselFile1 />
      </div>

    </div>
  )
}

export default About