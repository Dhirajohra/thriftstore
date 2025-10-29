import mongoose from 'mongoose';
import Product from './models/products.js';

const sampleProducts = [
  {
    name: "Vintage Leather Jacket",
    price: 2999,
    description: "Genuine leather vintage jacket from the 90s, excellent condition",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 15
  },
  {
    name: "Classic Denim Jeans",
    price: 1499,
    description: "High-quality denim jeans, perfect fit for everyday wear",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 20
  },
  {
    name: "Retro Sunglasses",
    price: 899,
    description: "Stylish retro sunglasses with UV protection",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    category: "Accessories",
    quantity: 15
  },
  {
    name: "Handmade Ceramic Mug",
    price: 499,
    description: "Beautiful handmade ceramic mug, perfect for coffee lovers",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop",
    category: "Home Decor",
    quantity: 25
  },
  {
    name: "Vintage Camera",
    price: 3999,
    description: "Classic film camera from the 80s, fully functional",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop",
    category: "Electronics",
    quantity: 8
  },
  {
    name: "Handwoven Basket",
    price: 799,
    description: "Eco-friendly handwoven basket, perfect for storage",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    category: "Home Decor",
    quantity: 12
  },
  {
    name: "Leather Crossbody Bag",
    price: 2499,
    description: "Elegant leather crossbody bag with multiple compartments",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    category: "Accessories",
    quantity: 10
  },
  {
    name: "Wooden Chess Set",
    price: 1999,
    description: "Handcrafted wooden chess set with detailed pieces",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&h=400&fit=crop",
    category: "Games",
    quantity: 6
  },
  {
    name: "Floral Skirt",
    price: 1299,
    description: "Beautiful floral print skirt, perfect for summer outings",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 18
  },
  {
    name: "Cotton Blouse",
    price: 999,
    description: "Comfortable cotton blouse with elegant design",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 22
  },
  {
    name: "Designer Jeans",
    price: 1899,
    description: "Premium designer jeans with perfect fit",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 14
  },
  {
    name: "Ethnic Kurti",
    price: 1599,
    description: "Traditional ethnic kurti with intricate embroidery",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 16
  },
  {
    name: "Silk Saree",
    price: 3499,
    description: "Luxurious silk saree with golden border",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 5
  },
  {
    name: "Casual T-Shirt",
    price: 699,
    description: "Comfortable cotton t-shirt for everyday wear",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 30
  },
  {
    name: "Leather Boots",
    price: 2799,
    description: "Stylish leather boots with durable sole",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    category: "Clothing",
    quantity: 9
  },
  {
    name: "Vintage Watch",
    price: 2299,
    description: "Classic vintage watch with leather strap",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
    category: "Accessories",
    quantity: 7
  },

];

async function seedDatabase() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/thriftstore", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Clear existing products
    await Product.deleteMany({});
    
    // Insert sample products
    await Product.insertMany(sampleProducts);
    
    console.log("✅ Sample products added successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
