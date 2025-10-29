import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  image: String,
  category: String,
  quantity: { type: Number, required: true, default: 0, min: 0 }, // Available quantity in stock
  isAvailable: { type: Boolean, default: true } // Computed field based on quantity
}, {
  timestamps: true
});

// Pre-save middleware to update isAvailable based on quantity
productSchema.pre('save', function(next) {
  this.isAvailable = this.quantity > 0;
  next();
});

export default mongoose.model('Product', productSchema);
