import express from 'express';
import { body, param, validationResult } from 'express-validator';
import Cart from '../models/Cart.js';
import Product from '../models/products.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const addToCartValidation = [
  body('productId').isMongoId().withMessage('Invalid product ID'),
  body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1')
];

const updateCartValidation = [
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be 0 or greater')
];

const productIdValidation = [
  param('productId').isMongoId().withMessage('Invalid product ID')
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

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');

    if (!cart) {
      // Create empty cart if none exists
      cart = new Cart({ userId: req.user.id, items: [] });
      await cart.save();
      await cart.populate('items.productId');
    }

    // Calculate total amount
    await cart.calculateTotalAmount();
    await cart.save();

    res.json({
      success: true,
      data: {
        _id: cart._id,
        userId: cart.userId,
        items: cart.items,
        totalItems: cart.totalItems,
        totalAmount: cart.totalAmount,
        createdAt: cart.createdAt,
        updatedAt: cart.updatedAt
      }
    });
  } catch (err) {
    console.error('Error fetching cart:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching cart'
    });
  }
});

// @route   POST /api/cart
// @desc    Add item to cart
// @access  Private
router.post('/', authenticateToken, addToCartValidation, handleValidationErrors, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      // Create new cart
      cart = new Cart({
        userId: req.user.id,
        items: [{ productId, quantity }]
      });
    } else {
      // Check if product already in cart
      const existingItemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (existingItemIndex > -1) {
        // Update quantity
        cart.items[existingItemIndex].quantity += quantity;
      } else {
        // Add new item
        cart.items.push({ productId, quantity });
      }
    }

    await cart.save();
    await cart.populate('items.productId');
    await cart.calculateTotalAmount();
    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Item added to cart successfully',
      data: {
        _id: cart._id,
        userId: cart.userId,
        items: cart.items,
        totalItems: cart.totalItems,
        totalAmount: cart.totalAmount
      }
    });
  } catch (err) {
    console.error('Error adding item to cart:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while adding item to cart'
    });
  }
});

// @route   PUT /api/cart/:productId
// @desc    Update item quantity in cart
// @access  Private
router.put('/:productId', authenticateToken, productIdValidation, updateCartValidation, handleValidationErrors, async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    if (quantity === 0) {
      // Remove item from cart
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    await cart.populate('items.productId');
    await cart.calculateTotalAmount();
    await cart.save();

    res.json({
      success: true,
      message: quantity === 0 ? 'Item removed from cart' : 'Cart updated successfully',
      data: {
        _id: cart._id,
        userId: cart.userId,
        items: cart.items,
        totalItems: cart.totalItems,
        totalAmount: cart.totalAmount
      }
    });
  } catch (err) {
    console.error('Error updating cart:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while updating cart'
    });
  }
});

// @route   DELETE /api/cart/:productId
// @desc    Remove item from cart (DELETE operation)
// @access  Private
router.delete('/:productId', authenticateToken, productIdValidation, handleValidationErrors, async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    // Remove item from cart
    cart.items.splice(itemIndex, 1);

    await cart.save();
    await cart.populate('items.productId');
    await cart.calculateTotalAmount();
    await cart.save();

    res.json({
      success: true,
      message: 'Item removed from cart successfully',
      data: {
        _id: cart._id,
        userId: cart.userId,
        items: cart.items,
        totalItems: cart.totalItems,
        totalAmount: cart.totalAmount
      }
    });
  } catch (err) {
    console.error('Error removing item from cart:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while removing item from cart'
    });
  }
});

// @route   DELETE /api/cart
// @desc    Clear entire cart
// @access  Private
router.delete('/', authenticateToken, async (req, res) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: [], totalItems: 0, totalAmount: 0 },
      { new: true }
    );

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    res.json({
      success: true,
      message: 'Cart cleared successfully',
      data: {
        _id: cart._id,
        userId: cart.userId,
        items: [],
        totalItems: 0,
        totalAmount: 0
      }
    });
  } catch (err) {
    console.error('Error clearing cart:', err);
    res.status(500).json({
      success: false,
      message: 'Server error while clearing cart'
    });
  }
});

export default router;
