import mongoose from 'mongoose';
import User from './models/User.js';

async function seedUsers() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/thriftstore", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Check if demo user exists
    const existingUser = await User.findOne({ email: 'demo@demo.com' });
    if (existingUser) {
      console.log("✅ Demo user already exists!");
      process.exit(0);
    }

    // Create demo user
    const demoUser = new User({
      name: 'Demo User',
      email: 'demo@demo.com',
      password: 'demo123'
    });

    await demoUser.save();

    console.log("✅ Demo user created successfully!");
    console.log("Email: demo@demo.com");
    console.log("Password: demo123");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding users:", error);
    process.exit(1);
  }
}

seedUsers();
