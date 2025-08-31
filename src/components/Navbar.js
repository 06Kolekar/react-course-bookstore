import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  Navbar as NavbarBs,
  Nav,
  NavItem,
  NavLink,
  NavbarBrand,
  Row,
  Col,
} from "reactstrap";
import "../styles/Navbar.css";

const Navbar = ({ tcolor }) => {
  const location = useLocation(); // Get current route
  const isHomePage = location.pathname === "/"; // Fix: Check "/" for home page
  const { cart } = useCart();
  return (
    <div>
      <NavbarBs
        className={`mb-auto text-dark navbar ${
          isHomePage ? "navbar-overlay" : ""
        }`}
        dark
        expand="md"
      >
        <Row className="container-md text-center p-2">
          <Col className="mx-5 text-center">
            <NavbarBrand
              tag={Link}
              to="/"
              className="mt-5"
              style={{ color: tcolor, fontSize: "1.2rem", fontWeight: "500" }}
            >
              E-Learning App
            </NavbarBrand>
          </Col>
          <Col className="ms-5 text-center">
            <Nav className="ms-auto text-center navbar-nav" navbar>
              <NavItem className="nav-item">
                <NavLink
                  tag={Link}
                  to="/"
                  style={{
                    color: tcolor,
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                >
                  Home
                </NavLink>
              </NavItem>
              <NavItem className="nav-item">
                <NavLink
                  tag={Link}
                  to="/CallApis"
                  style={{
                    color: tcolor,
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                >
                  CallApis
                </NavLink>
              </NavItem>
              <NavItem className="nav-item">
                <NavLink
                  tag={Link}
                  to="/AddBook"
                  style={{
                    color: tcolor,
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                >
                  AddBook
                </NavLink>
              </NavItem>
              <NavItem className="nav-item">
                <NavLink
                  tag={Link}
                  to="/Courses"
                  style={{
                    color: tcolor,
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                >
                  Courses
                </NavLink>
              </NavItem>
              <NavItem className="nav-item">
                <NavLink
                  tag={Link}
                  to="/Course/:id"
                  style={{
                    color: tcolor,
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                >
                  CourseDetails
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink tag={Link} to="/Cart" style={{ color: tcolor, position: "relative" }}>
                  Cart <span className="cart-count">{cart.length}</span>
                </NavLink>
              </NavItem>

              <NavItem className="nav-item">
                <NavLink
                  tag={Link}
                  to="/Checkout"
                  style={{
                    color: tcolor,
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                >
                  Checkout
                </NavLink>
              </NavItem>
              <NavItem className="nav-item">
                <NavLink
                  tag={Link}
                  to="/contact"
                  style={{
                    color: tcolor,
                    fontSize: "1.2rem",
                    fontWeight: "500",
                  }}
                >
                  Contact
                </NavLink>
              </NavItem>
            </Nav>
          </Col>
        </Row>
      </NavbarBs>
    </div>
  );
};

export default Navbar;
