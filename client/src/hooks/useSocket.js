import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useDispatch } from 'react-redux';
import { updateProduct, removeProduct } from '../slices/productSlice';

const SOCKET_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

export function useSocket(onOrderStatusUpdate) {
  const socketRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    socketRef.current = io(SOCKET_URL);

    socketRef.current.on('connect', () => {
      console.log('🔌 Connected to WebSocket server');
    });

    // Listen for product updates (quantity changes, new products)
    socketRef.current.on('productUpdate', (productData) => {
      console.log('📦 Product update received:', productData);
      dispatch(updateProduct(productData));
    });

    // Listen for product removals
    socketRef.current.on('productRemoved', (productId) => {
      console.log('🗑️ Product removed:', productId);
      dispatch(removeProduct(productId));
    });

    // Listen for order status updates
    socketRef.current.on('orderStatusUpdate', (order) => {
      console.log('📋 Order status update:', order);
      if (onOrderStatusUpdate) {
        onOrderStatusUpdate(order);
      }
    });

    socketRef.current.on('disconnect', () => {
      console.log('🔌 Disconnected from WebSocket server');
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [dispatch, onOrderStatusUpdate]);

  return socketRef.current;
}
