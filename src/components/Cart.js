import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";

const Cart = () => {
  const { cart, removeFromCart } = useCart(); // Get cart data and remove function

  return (
    <div className="container">
      <Container fluid>
      <h2 className="text-center">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <Row className="m-1">
          <Row className="text-center m-1 p-1 border border-2 rounded-1">
            {cart.map((item) => (
              <div key={item.id} className="text-center p-3 m-1 border border-1 rounded-1 w-25">
                <img src={item.image} alt={item.title} width="100" />
                <div>
                  <span>{item.title}</span>
                </div>
                <div>
                  <button onClick={() => removeFromCart(item.id)} className="btn btn-outline-danger m-1 rounded-1">Remove</button>
                </div>
                
              </div>
            ))}
          </Row>
          <Link to="/checkout">
            <button className="btn btn-success m-1 rounded-1 text-center">Proceed to Checkout</button>
          </Link>
        </Row>
      )}
      </Container>
      
    </div>
  );
};

export default Cart;
