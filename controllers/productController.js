import Product from "../models/products.js";

// Helper function to emit product updates via Socket.IO
const emitProductUpdate = (io, product) => {
  if (io) {
    io.emit('productUpdate', {
      _id: product._id,
      name: product.name,
      quantity: product.quantity,
      isAvailable: product.isAvailable,
      updatedAt: product.updatedAt
    });
  }
};

// GET all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// ADD new product
export const addProduct = async (req, res) => {
  try {
    const { name, price, description, image, category, quantity } = req.body;
    const newProduct = new Product({
      name,
      price,
      description,
      image,
      category,
      quantity: quantity || 0
    });
    await newProduct.save();

    // Emit real-time update to all connected clients
    const io = req.app.get('io');
    emitProductUpdate(io, newProduct);

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// UPDATE product (including quantity changes)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Emit real-time update to all connected clients
    const io = req.app.get('io');
    emitProductUpdate(io, updatedProduct);

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// DELETE product
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Emit real-time update to all connected clients (product removed)
    const io = req.app.get('io');
    if (io) {
      io.emit('productRemoved', { _id: id });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Reduce product quantity (used when orders are placed)
export const reduceProductQuantity = async (productId, quantity, io) => {
  try {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found');
    }

    if (product.quantity < quantity) {
      throw new Error('Insufficient stock');
    }

    product.quantity -= quantity;
    await product.save();

    // Emit real-time update to all connected clients
    emitProductUpdate(io, product);

    return product;
  } catch (error) {
    throw error;
  }
};
