import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  function addToCart(product) {
    setItems(prev => {
      const found = prev.find(item => item.id === product.id);
      if (found) {
        return prev.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item);
      }
      return [...prev, {...product, qty: 1}];
    });
  }

  function changeQty(id, qty) {
    setItems(prev => prev.map(item => item.id === id ? {...item, qty} : item));
  }

  function removeFromCart(id) {
    setItems(prev => prev.filter(item => item.id !== id));
  }

  return (
    <CartContext.Provider value={{ items, addToCart, changeQty, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
