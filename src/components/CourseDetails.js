import React from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext"; // Import useCart from context
import Rating from "./Rating";
import "../styles/Courses.css";

const courseData = {
  1: { id: 1, title: "React Basics", description: "Learn the fundamentals of React.", rating: 4.5, image: "/img/logo512.png" },
  2: { id: 2, title: "JavaScript Mastery", description: "Master JavaScript with hands-on projects.", rating: 4.8, image: "/img/js.png" },
  3: { id: 3, title: "Java Full Stack Development", description: "Build Java full-stack applications with React and Node.js.", rating: 4.7, image: "/img/Java.png" },
};

const CourseDetails = () => {
  const { id } = useParams();
  const course = courseData[id];
  const { addToCart } = useCart(); // Get addToCart function from context

  if (!course) return <h2 className="container-fluid text-center">Course Not Found</h2>;

  return (
    <div className="course-details">
      <img src={course.image} alt={course.title} className="course-img" />
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <h3>⭐ {course.rating}</h3>
      <Rating />

      {/* Add to Cart Button */}
      <button className="add-to-cart-btn" onClick={() => addToCart(course)}>
        Enroll
      </button>
    </div>
  );
};

export default CourseDetails;
