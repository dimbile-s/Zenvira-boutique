
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AariClass from "./AariClass";
import "./Courses.css";

function Courses() {

  const [course, setCourse] = useState("");
  const navigate = useNavigate();

  const handleCourseChange = (e) => {

    const selectedCourse = e.target.value;
    setCourse(selectedCourse);

    if (selectedCourse === "Aari Class") {
      navigate("/courses/aari-class");
    }
    else if (selectedCourse === "Tailoring") {
      navigate("/course/tailoring-class");
    }
    else if (selectedCourse === "Embroidery") {
      navigate("/course/embroidery-class");
    }
    else if (selectedCourse === "Fashion Designing") {
      navigate("/course/fashion-designing");
    }
  };

  return (
    <div className="courses-section">

      <div className="container">

        <h1 className="text-center">Our Courses</h1>

        <p className="text-center">
          Learn new skills and explore your creativity
        </p>

        <div className="course-dropdown">

          <h3>Select Your Course</h3>

          <select
            value={course}
            onChange={handleCourseChange}
          >
            <option value="">Choose a Course</option>
            <option value="Aari Class">Aari Class</option>
            <option value="Tailoring">Tailoring</option>
            <option value="Embroidery">Embroidery</option>
            <option value="Fashion Designing">
              Fashion Designing
            </option>
          </select>

          <h3>
            Selected Course: {course || "None"}
          </h3>

        </div>

      </div>

    </div>
  );
}

export default Courses;
