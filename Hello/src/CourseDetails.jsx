
import React from "react";
import { useParams } from "react-router-dom";
import "./CourseDetails.css";

function CourseDetails() {

  const { courseName } = useParams();

  const courses = {
    "aari-class": {
      title: "Aari Class",
      description: "Learn beautiful Aari embroidery designs and traditional handwork.",
      topics: [
        "Basic Aari Embroidery",
        "Blouse Embroidery Designs",
        "Thread Work",
        "Stone and Bead Work",
        "Advanced Designs"
      ]
    },

    "tailoring-class": {
      title: "Tailoring Class",
      description: "Learn stitching techniques and garment making.",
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
      description: "Learn different embroidery techniques and creative designs.",
      topics: [
        "Hand Embroidery",
        "Thread Embroidery",
        "Flower Designs",
        "Fabric Decoration",
        "Advanced Embroidery"
      ]
    },

    "fashion-designing": {
      title: "Fashion Designing",
      description: "Explore creative fashion ideas and dress designing.",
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
    <div className="course-details">
      <div className="container">

        <h1>{selectedCourse.title}</h1>

        <p>{selectedCourse.description}</p>

        <h3>What You Will Learn</h3>

        <ul>
          {selectedCourse.topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default CourseDetails;
