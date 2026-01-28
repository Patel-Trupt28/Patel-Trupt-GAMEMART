import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (game) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === game.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === game.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...game, quantity: 1 }];
    });
    alert(`${game.title} added to your cart!`);
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prevCart) => {
      return prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const placeOrder = () => {
    if (cartItems.length === 0) return;
    
    // Generate random order number after 2024
    const orderNumber = Math.floor(Math.random() * 10000) + 2024;
    
    // Generate delivery date (7-14 days from now)
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 8) + 7);
    
    const newOrder = {
      id: Date.now(),
      orderNumber,
      items: [...cartItems],
      totalPrice: cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
      orderDate: new Date().toLocaleDateString(),
      deliveryDate: deliveryDate.toLocaleDateString(),
      status: 'Processing'
    };
    
    setOrders(prevOrders => [...prevOrders, newOrder]);
    setCartItems([]);
    alert('Order placed successfully!');
  };

  const cancelOrder = (orderId) => {
    setOrders(prevOrders => prevOrders.filter(order => order.id !== orderId));
  };

  return (
    <CartContext.Provider value={{ cartItems, orders, addToCart, updateQuantity, placeOrder, cancelOrder }}>
      {children}
    </CartContext.Provider>
  );
};
  
  