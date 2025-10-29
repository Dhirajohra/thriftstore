import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1>🛍️ Welcome to Thrift Store</h1>
          <p className="hero-subtitle">
            Discover amazing second-hand treasures at unbeatable prices. 
            From vintage fashion to unique home decor, find something special today!
          </p>
          <div className="hero-actions">
            <Link to="/products" className="cta-button">
              🛒 Shop Now
            </Link>
            <Link to="/about" className="secondary-button">
              ℹ️ Learn More
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="placeholder-image">
            🏪
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2>Why Choose Our Thrift Store?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Affordable Prices</h3>
            <p>Get quality items at a fraction of the original cost.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>Eco-Friendly</h3>
            <p>Reduce waste and support sustainable shopping.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Unique Finds</h3>
            <p>Discover one-of-a-kind items you won't find elsewhere.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Quick and reliable shipping to your doorstep.</p>
          </div>
        </div>
      </div>

      <div className="categories-section">
        <h2>Popular Categories</h2>
        <div className="categories-grid">
          <div className="category-card">
            <span className="category-icon">👕</span>
            <span className="category-name">Clothing</span>
          </div>
          <div className="category-card">
            <span className="category-icon">👟</span>
            <span className="category-name">Shoes</span>
          </div>
          <div className="category-card">
            <span className="category-icon">🏠</span>
            <span className="category-name">Home Decor</span>
          </div>
          <div className="category-card">
            <span className="category-icon">📚</span>
            <span className="category-name">Books</span>
          </div>
          <div className="category-card">
            <span className="category-icon">🎮</span>
            <span className="category-name">Electronics</span>
          </div>
          <div className="category-card">
            <span className="category-icon">💎</span>
            <span className="category-name">Accessories</span>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Products Available</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">99%</div>
            <div className="stat-label">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
