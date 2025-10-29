import express from 'express';
import { body, param, validationResult } from 'express-validator';
import Product from '../models/products.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const productValidation = [
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name must be 1-100 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description max 500 characters'),
  body('category').optional().trim().isLength({ min: 1, max: 50 }).withMessage('Category must be 1-50 characters'),
  body('image').optional().isURL().withMessage('Image must be a valid URL')
];

const idValidation = [
  param('id').isMongoId().withMessage('Invalid product ID')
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

import { getProducts, addProduct, updateProduct, deleteProduct } from '../controllers/productController.js';

// @route   GET /api/products
// @desc    Get all products with pagination and filtering
// @access  Public
router.get('/', getProducts);

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
router.get('/:id',
  idValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }
      res.json({
        success: true,
        data: product
      });
    } catch (err) {
      console.error('Error fetching product:', err);
      res.status(500).json({
        success: false,
        message: 'Server error while fetching product'
      });
    }
  }
);

// @route   POST /api/products
// @desc    Create new product
// @access  Private (Admin only)
router.post('/',
  authenticateToken,
  authorizeRoles('admin'),
  productValidation,
  handleValidationErrors,
  addProduct
);

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private (Admin only)
router.put('/:id',
  authenticateToken,
  authorizeRoles('admin'),
  idValidation,
  productValidation,
  handleValidationErrors,
  updateProduct
);

// @route   DELETE /api/products/:id
// @desc    Delete product
// @access  Private (Admin only)
router.delete('/:id',
  authenticateToken,
  authorizeRoles('admin'),
  idValidation,
  handleValidationErrors,
  deleteProduct
);

export default router;
