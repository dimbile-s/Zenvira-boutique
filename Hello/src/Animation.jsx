
import React, { useEffect, useRef, useState } from "react";
import "./Animation.css";

function Animation({ children }) {
  const animationRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const element = animationRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={animationRef}
      className={`animation-container ${
        show ? "animation-show" : ""
      }`}
    >
      {children}
    </div>
  );
}

export default Animation;
