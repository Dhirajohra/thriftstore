import { useState } from 'react';

export const useCart = () => {
  const [orderedProducts, setOrderedProducts] = useState({});

  const addToCart = (productId) => {
    setOrderedProducts(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const removeFromCart = (productId) => {
    setOrderedProducts(prev => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId] -= 1;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  };

  const clearCart = () => {
    setOrderedProducts({});
  };

  const getOrderCount = (productId) => {
    return orderedProducts[productId] || 0;
  };

  const getTotalAmount = (products) => {
    return products.reduce((total, product) => {
      if (orderedProducts[product._id]) {
        return total + (product.price * orderedProducts[product._id]);
      }
      return total;
    }, 0);
  };

  const getCartItems = (products) => {
    return products.filter(product => orderedProducts[product._id]);
  };

  return {
    orderedProducts,
    addToCart,
    removeFromCart,
    clearCart,
    getOrderCount,
    getTotalAmount,
    getCartItems
  };
};
