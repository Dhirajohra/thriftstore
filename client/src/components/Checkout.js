import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useToast } from '../hooks';
import { createOrder } from '../services/api';
import { fetchUserOrdersAsync } from '../slices/orderSlice';
import './Checkout.css';

const Checkout = ({ products, orderedProducts, getTotalAmount, clearCart, getCartItems, onBackToShopping, onOrderComplete }) => {
  const showToast = useToast();
  const dispatch = useDispatch();
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    city: '',
    zipCode: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 1: Customer Info, 2: Payment, 3: Review

  const cartItems = getCartItems(products);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!customerInfo.name || !customerInfo.email || !customerInfo.address || !customerInfo.city || !customerInfo.zipCode) {
        showToast('Please fill in all required fields', 'error');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    }
  };

  const handlePreviousStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleCheckout = async () => {
    setIsProcessing(true);

    try {
      const orderData = {
        items: cartItems.map(item => ({
          productId: item._id,
          quantity: orderedProducts[item._id]
        })),
        shippingAddress: {
          name: customerInfo.name,
          email: customerInfo.email,
          phone: customerInfo.phone,
          address: customerInfo.address,
          city: customerInfo.city,
          zipCode: customerInfo.zipCode
        },
        paymentMethod: paymentMethod
      };

      console.log('Placing order with data:', orderData); // Debug log
      const response = await createOrder(orderData);
      console.log('Order response:', response); // Debug log

      showToast('Order placed successfully! 🎉', 'success');
      clearCart();
      // Refresh orders in the store
      dispatch(fetchUserOrdersAsync());
      onOrderComplete && onOrderComplete();

    } catch (error) {
      console.error('Order placement error:', error);
      if (error.response && error.response.status === 401) {
        showToast('Session expired. Please log in again.', 'error');
        window.location.href = '/login';
      } else {
        showToast('Failed to place order. Please try again.', 'error');
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const renderCustomerInfoStep = () => (
    <div className="customer-info">
      <h3>Customer Information</h3>
      <form>
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="name"
            value={customerInfo.name}
            onChange={handleInputChange}
            required
            placeholder="Enter your full name"
          />
        </div>
        
        <div className="form-group">
          <label>Email Address *</label>
          <input
            type="email"
            name="email"
            value={customerInfo.email}
            onChange={handleInputChange}
            required
            placeholder="Enter your email"
          />
        </div>
        
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={customerInfo.phone}
            onChange={handleInputChange}
            placeholder="Enter your phone number"
          />
        </div>
        
        <div className="form-group">
          <label>Shipping Address *</label>
          <textarea
            name="address"
            value={customerInfo.address}
            onChange={handleInputChange}
            required
            rows="3"
            placeholder="Enter your complete address"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>City *</label>
            <input
              type="text"
              name="city"
              value={customerInfo.city}
              onChange={handleInputChange}
              required
              placeholder="Enter your city"
            />
          </div>

          <div className="form-group">
            <label>Zip Code *</label>
            <input
              type="text"
              name="zipCode"
              value={customerInfo.zipCode}
              onChange={handleInputChange}
              required
              placeholder="Enter zip code"
            />
          </div>
        </div>
      </form>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="payment-methods">
      <h3>Payment Method</h3>
      <div className="payment-options">
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === 'card'}
            onChange={() => handlePaymentMethodChange('card')}
          />
          <span>💳 Credit/Debit Card</span>
        </label>
        
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="upi"
            checked={paymentMethod === 'upi'}
            onChange={() => handlePaymentMethodChange('upi')}
          />
          <span>📱 UPI Payment</span>
        </label>
        
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={paymentMethod === 'cod'}
            onChange={() => handlePaymentMethodChange('cod')}
          />
          <span>💰 Cash on Delivery</span>
        </label>
        
        <label className="payment-option">
          <input
            type="radio"
            name="payment"
            value="netbanking"
            checked={paymentMethod === 'netbanking'}
            onChange={() => handlePaymentMethodChange('netbanking')}
          />
          <span>🏦 Net Banking</span>
        </label>
      </div>
    </div>
  );

  const renderReviewStep = () => (
    <div className="order-review">
      <h3>Review Your Order</h3>
      <div className="review-section">
        <h4>Customer Information</h4>
        <p><strong>Name:</strong> {customerInfo.name}</p>
        <p><strong>Email:</strong> {customerInfo.email}</p>
        <p><strong>Phone:</strong> {customerInfo.phone || 'Not provided'}</p>
        <p><strong>Address:</strong> {customerInfo.address}</p>
        <p><strong>City:</strong> {customerInfo.city}</p>
        <p><strong>Zip Code:</strong> {customerInfo.zipCode}</p>
      </div>
      
      <div className="review-section">
        <h4>Payment Method</h4>
        <p>
          {paymentMethod === 'card' && '💳 Credit/Debit Card'}
          {paymentMethod === 'upi' && '📱 UPI Payment'}
          {paymentMethod === 'cod' && '💰 Cash on Delivery'}
          {paymentMethod === 'netbanking' && '🏦 Net Banking'}
        </p>
      </div>
      
      <div className="review-section">
        <h4>Order Summary</h4>
        {cartItems.map(item => (
          <div key={item._id} className="review-item">
            <span>{item.name}</span>
            <span>₹{item.price} × {orderedProducts[item._id]} = ₹{item.price * orderedProducts[item._id]}</span>
          </div>
        ))}
        <div className="review-total">
          <strong>Total: ₹{getTotalAmount(products)}</strong>
        </div>
      </div>
    </div>
  );

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h2>🛒 Checkout</h2>
        <button onClick={onBackToShopping} className="back-button">
          ← Back to Shopping
        </button>
      </div>

      <div className="checkout-steps">
        <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>1. Customer Info</div>
        <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>2. Payment</div>
        <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>3. Review</div>
      </div>

      <div className="checkout-content">
        <div className="order-summary">
          <h3>Order Summary</h3>
          {cartItems.map(item => (
            <div key={item._id} className="order-item">
              <div className="item-info">
                <h4>{item.name}</h4>
                <p>₹{item.price} × {orderedProducts[item._id]} = ₹{item.price * orderedProducts[item._id]}</p>
              </div>
            </div>
          ))}
          <div className="order-total">
            <h3>Total: ₹{getTotalAmount(products)}</h3>
          </div>
        </div>

        <div className="checkout-form">
          {currentStep === 1 && renderCustomerInfoStep()}
          {currentStep === 2 && renderPaymentStep()}
          {currentStep === 3 && renderReviewStep()}

          <div className="checkout-navigation">
            {currentStep > 1 && (
              <button onClick={handlePreviousStep} className="nav-button prev">
                ← Previous
              </button>
            )}
            
            {currentStep < 3 ? (
              <button onClick={handleNextStep} className="nav-button next">
                Next →
              </button>
            ) : (
              <button 
                onClick={handleCheckout}
                disabled={isProcessing}
                className="place-order-button"
              >
                {isProcessing ? 'Processing...' : 'Place Order →'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
