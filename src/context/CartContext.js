import React, { createContext, useContext, useState } from "react";

// Create Context
const CartContext = createContext();

// Provide Context
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add to Cart
  const addToCart = (course) => {
    setCart([...cart, course]);
  };

  // Remove from Cart
  const removeFromCart = (courseId) => {
    setCart(cart.filter((course) => course.id !== courseId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook to Use Cart
export const useCart = () => {
  return useContext(CartContext);
};
