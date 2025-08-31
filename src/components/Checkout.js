import React from "react";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cart } = useCart(); // Get cart data

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>No items in the cart to checkout</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index} className="checkout-item">
              <img src={item.image} alt={item.title} width="50" />
              <span>{item.title}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Checkout;
