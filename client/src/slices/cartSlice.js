import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orderedProducts: {},
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const productId = action.payload;
      state.orderedProducts[productId] = (state.orderedProducts[productId] || 0) + 1;
    },
    removeFromCart: (state, action) => {
      const productId = action.payload;
      if (state.orderedProducts[productId] > 1) {
        state.orderedProducts[productId] -= 1;
      } else {
        delete state.orderedProducts[productId];
      }
    },
    clearCart: (state) => {
      state.orderedProducts = {};
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

export const selectOrderedProducts = (state) => state.cart.orderedProducts;
export const selectOrderCount = (productId) => (state) => state.cart.orderedProducts[productId] || 0;
export const selectTotalAmount = (products) => (state) => {
  return products.reduce((total, product) => {
    if (state.cart.orderedProducts[product._id]) {
      return total + (product.price * state.cart.orderedProducts[product._id]);
    }
    return total;
  }, 0);
};
export const selectCartItems = (products) => (state) => {
  return products.filter(product => state.cart.orderedProducts[product._id]);
};

export default cartSlice.reducer;
