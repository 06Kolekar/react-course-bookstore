import React, { useState } from "react";
import "../styles/Courses.css";

const Rating = () => {
  const [rating, setRating] = useState(0);

  return (
    <div className="rating">
      <h3>Rate this Course</h3>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => setRating(star)}
          className={star <= rating ? "star selected" : "star"}
        >
          ⭐
        </span>
      ))}
      <p>Your Rating: {rating} / 5</p>
    </div>
  );
};

export default Rating;
