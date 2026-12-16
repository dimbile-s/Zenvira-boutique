
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Dropdown() {

  const [show, setShow] = useState(false);

  return (
    <li className="zen-course-dropdown">

      <button
        className="zen-course-toggle"
        onClick={() => setShow(!show)}
      >
        Courses ▾
      </button>

      {show && (

        <ul className="zen-course-menu">

          {/* AARI CLASS */}

          <li>
            <Link
              to="/courses/aari-class"
              onClick={() => setShow(false)}
            >
              Aari Class
            </Link>
          </li>


          {/* TAILORING CLASS */}

          <li>
            <Link
              to="/course/tailoring-class"
              onClick={() => setShow(false)}
            >
              Tailoring Class
            </Link>
          </li>


          {/* EMBROIDERY CLASS */}

          <li>
            <Link
              to="/course/embroidery-class"
              onClick={() => setShow(false)}
            >
              Embroidery Class
            </Link>
          </li>


          {/* FASHION DESIGNING */}

          <li>
            <Link
              to="/course/fashion-designing"
              onClick={() => setShow(false)}
            >
              Fashion Designing
            </Link>
          </li>

        </ul>

      )}

    </li>
  );
}

export default Dropdown;
