import axios from 'axios';
import { store } from '../store';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5001',
  // For containerized setup, use backend service name
  // baseURL: 'http://backend:5001', // Uncomment for Docker Compose
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    // Try to get token from Redux state or localStorage fallback
    let token = state.user.token;
    if (!token) {
      token = localStorage.getItem('token');
    }
    console.log('API Request Interceptor - Token:', token); // Debug log
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh or errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Fetch products
export const fetchProducts = async () => {
  try {
    const response = await api.get('/api/products');
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Auth functions
export const registerUser = async (userData) => {
  try {
    const response = await api.post('/api/auth/register', userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/api/auth/login', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await api.get('/api/users');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateProfile = async (profileData) => {
  try {
    const response = await api.post('/api/users/profile', profileData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Order functions
export const createOrder = async (orderData) => {
  try {
    const response = await api.post('/api/orders', orderData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getUserOrders = async () => {
  try {
    const response = await api.get('/api/users/orders');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getOrderDetails = async (orderId) => {
  try {
    const response = await api.get(`/api/users/orders/${orderId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Wishlist functions
export const getWishlist = async () => {
  try {
    const response = await api.get('/api/users/wishlist');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addToWishlist = async (productId) => {
  try {
    const response = await api.post('/api/users/wishlist', { productId });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const removeFromWishlist = async (productId) => {
  try {
    const response = await api.delete('/api/users/wishlist', { data: { productId } });
    return response.data;
  } catch (error) {
    throw error;
  }
};
