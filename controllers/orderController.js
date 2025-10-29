import Order from '../models/Order.js';
import { reduceProductQuantity } from './productController.js';

// CREATE new order (reduces product quantities and emits updates)
export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    const userId = req.user.id; // From auth middleware

    // Validate items
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item' });
    }

    // Calculate total amount and validate stock
    let totalAmount = 0;
    const io = req.app.get('io');

    for (const item of items) {
      const { productId, quantity } = item;
      if (!productId || !quantity || quantity <= 0) {
        return res.status(400).json({ message: 'Invalid item data' });
      }

      // Check if product exists and has sufficient stock
      const product = await reduceProductQuantity(productId, quantity, io);
      totalAmount += product.price * quantity;

      // Update item with current product data
      item.name = product.name;
      item.price = product.price;
      item.image = product.image;
    }

    // Create order
    const order = new Order({
      userId,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod
    });

    await order.save();

    // Emit order status update (for order tracking if needed)
    if (io) {
      io.emit('orderStatusUpdate', {
        _id: order._id,
        status: order.status,
        userId: order.userId
      });
    }

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        _id: order._id,
        items: order.items,
        totalAmount: order.totalAmount,
        status: order.status,
        orderDate: order.orderDate
      }
    });
  } catch (error) {
    console.error('Error creating order:', error);
    if (error.message === 'Product not found' || error.message === 'Insufficient stock') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error while creating order' });
  }
};

// GET user's orders
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching orders' });
  }
};

// UPDATE order status (admin only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Emit order status update
    const io = req.app.get('io');
    if (io) {
      io.emit('orderStatusUpdate', {
        _id: order._id,
        status: order.status,
        userId: order.userId
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error while updating order' });
  }
};
