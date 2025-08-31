import React from "react";
import { Link } from "react-router-dom";
import "../styles/Courses.css";

const courses = [
  { id: 1, title: "React Basics", image: "/img/logo512.png", rating: 4.5 },
  { id: 2, title: "JavaScript Mastery", image: "/img/js.png", rating: 4.8 },
  { id: 3, title: "Java Full Stack Development", image: "/img/java.png", rating: 4.7 },
];

const CourseList = () => {
  return (
    <div className="course-list">
      <h2>Available Courses</h2>
      <div className="courses">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <img src={course.image} alt={course.title} />
            <h3>{course.title}</h3>
            <p>⭐ {course.rating}</p>
            <Link to={`/course/${course.id}`} className="btn btn-warning">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseList;
