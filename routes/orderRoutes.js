import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';
import { createOrder, getUserOrders, updateOrderStatus } from '../controllers/orderController.js';

const router = express.Router();

// Validation rules
const orderValidation = [
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('items.*.productId').isMongoId().withMessage('Invalid product ID'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('shippingAddress.name').trim().isLength({ min: 1 }).withMessage('Name is required'),
  body('shippingAddress.email').isEmail().withMessage('Valid email is required'),
  body('shippingAddress.address').trim().isLength({ min: 1 }).withMessage('Address is required'),
  body('paymentMethod').isIn(['card', 'upi', 'cod', 'netbanking']).withMessage('Invalid payment method')
];

const idValidation = [
  param('id').isMongoId().withMessage('Invalid order ID')
];

// Validation error handler
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// @route   POST /api/orders
// @desc    Create new order
// @access  Private (Authenticated users)
router.post('/',
  authenticateToken,
  orderValidation,
  handleValidationErrors,
  createOrder
);

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private (Authenticated users)
router.get('/',
  authenticateToken,
  getUserOrders
);

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private (Admin only)
router.put('/:id/status',
  authenticateToken,
  authorizeRoles('admin'),
  idValidation,
  handleValidationErrors,
  updateOrderStatus
);

export default router;
