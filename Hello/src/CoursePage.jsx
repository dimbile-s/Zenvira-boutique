
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CoursePage.css";

import tailorImage from "./assets/tailor.jpg";
import threadImage from "./assets/thread.jpg";
import fashionImage from "./assets/fashion.jpg";

function CoursePage() {

  const { courseName } = useParams();
  const navigate = useNavigate();

  const courses = {
    "tailoring-class": {
      title: "Tailoring Class",
      description: "Learn professional stitching techniques and create beautiful garments with confidence.",
      image: tailorImage,
      topics: [
        "Basic Stitching",
        "Measurements",
        "Blouse Stitching",
        "Chudidar Stitching",
        "Dress Making"
      ]
    },

    "embroidery-class": {
      title: "Embroidery Class",
      description: "Learn beautiful embroidery techniques and create attractive designs using different threads and stitches.",
      image: threadImage,
      topics: [
        "Basic Hand Embroidery",
        "Thread Embroidery",
        "Flower Designs",
        "Fabric Decoration",
        "Advanced Embroidery Designs"
      ]
    },

    "fashion-designing": {
      title: "Fashion Designing",
      description: "Explore your creativity and learn to design stylish outfits with unique fashion ideas.",
      image: fashionImage,
      topics: [
        "Fashion Illustration",
        "Fabric Selection",
        "Dress Patterns",
        "Designing Techniques",
        "Creative Styling"
      ]
    }
  };

  const selectedCourse = courses[courseName];

  if (!selectedCourse) {
    return <h2>Course Not Found!</h2>;
  }

  return (
    <div className="course-page">

      {/* COURSE INTRODUCTION */}

      <section className="course-intro">

        <div className="course-intro-content">

          <h1>{selectedCourse.title}</h1>

          <p>{selectedCourse.description}</p>

          <h3>What You Will Learn</h3>

          <ul>
            {selectedCourse.topics.map((topic, index) => (
              <li key={index}>{topic}</li>
            ))}
          </ul>

        </div>

        <div className="course-intro-image">
          <img
            src={selectedCourse.image}
            alt={selectedCourse.title}
          />
        </div>

      </section>

      {/* JOIN NOW */}

      <section className="join-course">

        <h2>Join Our {selectedCourse.title}</h2>

        <p>
          Discover your creativity and develop your skills
          with our professional training.
        </p>

        <h4>
          Start Your Learning Journey Today!
        </h4>

        <button
          onClick={() =>
            navigate(`/course-register/${courseName}`)
          }
        >
          Join Now
        </button>

      </section>

      {/* WHATSAPP ICON */}

      <a
        href="https://wa.me/9845637290"
        className="course-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <i className="bi bi-whatsapp"></i>
      </a>

    </div>
  );
}

export default CoursePage;
