import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import userReducer from './slices/userSlice';
import productReducer from './slices/productSlice';
import themeReducer from './slices/themeSlice';
import orderReducer from './slices/orderSlice';
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    products: productReducer,
    theme: themeReducer,
    orders: orderReducer,
  },
});


