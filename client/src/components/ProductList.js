import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsAsync, selectProducts, selectLoading, selectError } from '../slices/productSlice';
import { useToast, useHover, useSocket } from '../hooks';
import './ProductList.css';

const ProductList = ({ orderedProducts, addToCart, removeFromCart, clearCart, getOrderCount, getTotalAmount, onCheckout }) => {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const { hoveredProduct, handleMouseEnter, handleMouseLeave } = useHover();
  const showToast = useToast();
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize socket for real-time updates
  useSocket();

  // Fetch products on component mount
  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(fetchProductsAsync());
    }
  }, [dispatch, products]);

  const handleOrder = (productId) => {
    addToCart(productId);
    const product = products.find(p => p._id === productId);
    showToast(`${product.name} added to cart! 🛒`);
  };

  const handleCheckout = () => {
    if (!orderedProducts || Object.keys(orderedProducts).length === 0) {
      showToast('Your cart is empty!');
      return;
    }

    // Navigate to checkout form
    onCheckout && onCheckout();
  };

  const handleQuickView = (product) => {
    const message = `
      🛍️ ${product.name}
      💰 Price: ₹${product.price}
      📦 Category: ${product.category}
      ${product.description ? `📝 Description: ${product.description}` : ''}
    `;

    alert(message);
  };

  // Fix: Add safety check for products array
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">Error loading products: {error}</div>;
  }

  return (
    <div className="product-list-container">
      <h2>🛍️ Available Products</h2>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search products by name, category, or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div
            key={product._id}
            className={`product-card ${hoveredProduct === product._id ? 'hovered' : ''} ${!product.isAvailable ? 'out-of-stock' : ''}`}
            onMouseEnter={() => handleMouseEnter(product._id)}
            onMouseLeave={handleMouseLeave}
          >
            {product.image && (
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
            )}

            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">₹{product.price}</p>
              <p className="product-category">Category: {product.category}</p>
              {product.description && (
                <p className="product-description">{product.description}</p>
              )}
              {!product.isAvailable && (
                <p className="stock-status out-of-stock-text">Out of Stock</p>
              )}
              {product.isAvailable && product.quantity <= 5 && (
                <p className="stock-status low-stock-text">Only {product.quantity} left!</p>
              )}
            </div>

            <div className="product-actions">
              <button
                className="order-button"
                onClick={() => handleOrder(product._id)}
                disabled={!product.isAvailable || product.quantity <= 0}
              >
                {product.isAvailable && product.quantity > 0 ? `Add to Cart 🛒 (${product.quantity} available)` : 'Out of Stock'}
              </button>
              {getOrderCount(product._id) > 0 && (
                <div className="cart-controls">
                  <span className="order-count">
                    Ordered: {getOrderCount(product._id)}
                  </span>
                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(product._id)}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Hover overlay */}
            <div className="hover-overlay" onClick={() => handleQuickView(product)}>
              <span>Quick View</span>
            </div>
          </div>
        ))}
      </div>

      {Object.keys(orderedProducts).length > 0 && (
        <div className="order-summary">
          <h3>🛒 Your Cart Summary</h3>
          <ul>
            {(products && Array.isArray(products)) ? products
              .filter(product => orderedProducts[product._id])
              .map(product => (
                <li key={product._id}>
                  {product.name} - Quantity: {orderedProducts[product._id]} - Total: ₹{product.price * orderedProducts[product._id]}
                </li>
              )) : null
            }
          </ul>
          <div className="total-amount">
            <strong>Total Amount: ₹{getTotalAmount(products)}</strong>
          </div>
          <button className="clear-cart-button" onClick={clearCart}>
            Clear Cart
          </button>
          <button className="checkout-button" onClick={handleCheckout}>
            Proceed to Checkout →
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
