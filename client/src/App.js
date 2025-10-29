import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductsAsync, selectProducts, selectLoading, selectError } from './slices/productSlice';
import { selectOrderedProducts, addToCart, removeFromCart, clearCart } from './slices/cartSlice';
import { selectIsLoggedIn, login, logout } from './slices/userSlice';
import { selectTheme, toggleTheme } from './slices/themeSlice';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import ProductList from './components/ProductList';
import Checkout from './components/Checkout';
import Orders from './components/Orders';
import ErrorBoundary from './components/ErrorBoundary';
import Login from './components/Login';
import Home from './components/Home';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const isCheckingOutState = useState(false);
  const isCheckingOut = isCheckingOutState[0];
  const setIsCheckingOut = isCheckingOutState[1];

  const theme = useSelector(selectTheme);

  const products = useSelector(selectProducts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const orderedProducts = useSelector(selectOrderedProducts);

  useEffect(() => {
    // Check if user is already logged in
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (loggedIn) {
      dispatch(login(localStorage.getItem('userEmail')));
      dispatch(fetchProductsAsync());
    }
  }, [dispatch]);

  const retryFetch = () => {
    dispatch(fetchProductsAsync());
  };

  const handleLogin = (success, userEmail) => {
    if (success) {
      dispatch(login(userEmail));
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', userEmail);
      dispatch(fetchProductsAsync());
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    dispatch(logout());
    setIsCheckingOut(false);
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
  };

  const handleBackToShopping = () => {
    setIsCheckingOut(false);
  };

  const handleOrderComplete = () => {
    setIsCheckingOut(false);
    dispatch(clearCart());
    dispatch(fetchProductsAsync());
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  // Protected Route Component
  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <ErrorBoundary>
        <div className={`app-container ${theme}`}>
          <header className="app-header">
            <div className="header-content">
              <div className="logo">
                🛍️ Thrift Store
              </div>
              <nav className="nav-menu">
                <Link to="/" className="nav-link">Home</Link>
                {isLoggedIn && <Link to="/products" className="nav-link">Products</Link>}
                {isLoggedIn && <Link to="/orders" className="nav-link">My Orders</Link>}
                {isCheckingOut && (
                  <Link to="/products" className="nav-link">Back to Shopping</Link>
                )}
              </nav>
              <div className="header-actions">
                <button
                  onClick={handleToggleTheme}
                  className="theme-toggle-button"
                  title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                  {theme === 'light' ? '🌙' : '☀️'}
                </button>
                {isLoggedIn ? (
                  <button
                    onClick={handleLogout}
                    className="logout-button"
                  >
                    Logout
                  </button>
                ) : (
                  <Link to="/login" className="login-button">
                    Login
                  </Link>
                )}
              </div>
            </div>
          </header>

          <main className="main-content fade-in">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/products" element={
                <ProtectedRoute>
                  {loading ? (
                    <div className="loading-container">
                      <LoadingSpinner />
                    </div>
                  ) : error ? (
                    <div className="error-container">
                      <ErrorDisplay message={error} onRetry={retryFetch} />
                    </div>
                  ) : isCheckingOut ? (
                    <Checkout
                      products={products}
                      orderedProducts={orderedProducts}
                      addToCart={(id) => dispatch(addToCart(id))}
                      removeFromCart={(id) => dispatch(removeFromCart(id))}
                      clearCart={() => dispatch(clearCart())}
                      getTotalAmount={(products) => products.reduce((total, product) => {
                        if (orderedProducts[product._id]) {
                          return total + (product.price * orderedProducts[product._id]);
                        }
                        return total;
                      }, 0)}
                      getCartItems={(products) => products.filter(product => orderedProducts[product._id])}
                      onBackToShopping={handleBackToShopping}
                      onOrderComplete={handleOrderComplete}
                    />
                  ) : (
                    <ProductList
                      products={products}
                      orderedProducts={orderedProducts}
                      addToCart={(id) => dispatch(addToCart(id))}
                      removeFromCart={(id) => dispatch(removeFromCart(id))}
                      clearCart={() => dispatch(clearCart())}
                      getOrderCount={(id) => orderedProducts[id] || 0}
                      getTotalAmount={(products) => products.reduce((total, product) => {
                        if (orderedProducts[product._id]) {
                          return total + (product.price * orderedProducts[product._id]);
                        }
                        return total;
                      }, 0)}
                      onCheckout={handleCheckout}
                    />
                  )}
                </ProtectedRoute>
              } />
              <Route path="/orders" element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              } />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
