import React from "react";
import "../styles/About.css";
 // Add an image in the assets folder

const About = () => {
  return (
    <div className="about-container">
      {/* About Section */}
      <section className="about-section">
        <div className="about-image">
          <img src="img/man.jpg" alt="About Us" />
        </div>
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            Welcome to <strong>E-Learning Platform</strong>, your gateway to
            knowledge. We provide high-quality courses in various disciplines,
            helping learners achieve their educational goals.
          </p>
        </div>
        
      </section>

      {/* Aim Section */}
      <section className="aim-section">
        <h2>Our Aim</h2>
        <p>
          Our aim is to make learning accessible, interactive, and engaging for
          students and professionals across the globe. We empower individuals
          through quality education and innovative digital solutions.
        </p>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Live Classes</h3>
            <p>Interactive live sessions with expert instructors.</p>
          </div>
          <div className="feature-card">
            <h3>Course Certificates</h3>
            <p>Get certified upon course completion.</p>
          </div>
          <div className="feature-card">
            <h3>24/7 Access</h3>
            <p>Learn at your own pace anytime, anywhere.</p>
          </div>
          <div className="feature-card">
            <h3>Community Support</h3>
            <p>Join discussions and collaborate with learners worldwide.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
