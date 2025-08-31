import React from "react";
import Navbar from "../components/Navbar";
import About from "../pages/About"
import { Container } from "reactstrap";
import "../styles/Home.css"; // Import Home.css for background image styling

const Home = () => {
  return (
    <div>
        <div className="home">
      {/* Navbar Overlapping the Background */}
      <Navbar tcolor="white" />

      {/* Content Section */}
      <Container className="container-md p-5 mt-5 text-dark vh-100 w-100">
        <div className="container-md p-1 mt-5 text-center h-5 w-50 top-50 position-relative ">
          <h1 className="text-light rounded-1" style={{ backgroundColor: "rgba(2, 55, 215, 0.73)" }}>Hello, User</h1>
          <h3>
            <p className="text-light rounded-1" style={{ backgroundColor: "rgba(2, 55, 215, 0.73)" }}>Welcome To E-Learning and Upgrade your Skills and Knowledge</p>
          </h3>
        </div>
      </Container>
      
    </div>
    <div>
        <About></About>
      </div>
    </div>
    
    
  );
};

export default Home;
