import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserOrdersAsync, selectOrders, selectOrdersLoading, selectOrdersError, updateOrderStatus } from '../slices/orderSlice';
import LoadingSpinner from './LoadingSpinner';
import ErrorDisplay from './ErrorDisplay';
import { useSocket } from '../hooks/useSocket';
import Notifications from './Notifications';
import './Orders.css';

const Orders = () => {
  const dispatch = useDispatch();
  const orders = useSelector(selectOrders);
  const loading = useSelector(selectOrdersLoading);
  const error = useSelector(selectOrdersError);

  const [notifications, setNotifications] = useState([]);

  const handleOrderStatusUpdate = (updatedOrder) => {
    dispatch(updateOrderStatus(updatedOrder));
    setNotifications((prev) => [...prev, `Order #${updatedOrder._id.slice(-8)} status updated to ${updatedOrder.status}`]);
    setTimeout(() => {
      setNotifications((prev) => prev.slice(1));
    }, 5000);
  };

  useSocket(handleOrderStatusUpdate);

  useEffect(() => {
    dispatch(fetchUserOrdersAsync());
  }, [dispatch]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffa500';
      case 'confirmed': return '#007bff';
      case 'shipped': return '#28a745';
      case 'delivered': return '#17a2b8';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return (
      <div className="orders-container">
        <h2>My Orders</h2>
        <div className="loading-container">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-container">
        <h2>My Orders</h2>
        <ErrorDisplay message={error} onRetry={() => dispatch(fetchUserOrdersAsync())} />
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h2>My Orders</h2>
      <Notifications notifications={notifications} />
      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order._id.slice(-8)}</h3>
                  <p className="order-date">Ordered on {formatDate(order.orderDate)}</p>
                </div>
                <div className="order-status">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <div className="item-image">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <div className="no-image">No Image</div>
                      )}
                    </div>
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <p className="item-price">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <strong>Total: ${order.totalAmount.toFixed(2)}</strong>
                </div>
                {order.estimatedDelivery && (
                  <div className="delivery-info">
                    <p>Estimated Delivery: {formatDate(order.estimatedDelivery)}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
