import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import Product from '../models/Product.js';
import slugify from 'slugify';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Product.deleteMany({});

    // Create admin user
    const admin = new Admin({
      adminId: 'admin-001',
      email: 'admin@satyamplast.com',
      password: 'admin123'
    });
    await admin.save();
    console.log('Admin user created');
    console.log('Login credentials:');
    console.log('Email: admin@satyamplast.com');
    console.log('Password: admin123');

    // Sample products
    const products = [
      {
        name: 'Finish Dishwasher Salt',
        description: 'Premium dishwasher salt that prevents limescale buildup and ensures optimal dishwasher performance. Essential for hard water areas.',
        mainCategory: 'Cleaning Products',
        category: 'Cleaning Solutions',
        packageSize: '1.5kg containers',
        status: 'open'
      },
      {
        name: 'Fortune Dishwasher Rinse Aid',
        description: 'Professional-grade rinse aid that ensures spot-free drying and crystal-clear results on all dishware and glassware.',
        mainCategory: 'Cleaning Products',
        category: 'Rinse Aids',
        packageSize: '500ml bottles',
        status: 'open'
      },
      {
        name: 'Plastic Food Container',
        description: 'High-quality plastic food containers with airtight seals, perfect for food storage and preservation.',
        mainCategory: 'Plastic Products',
        category: 'Plastic Containers',
        packageSize: '500ml containers',
        status: 'open'
      },
      {
        name: 'Industrial Safety Equipment',
        description: 'Professional-grade safety equipment for industrial applications, meeting international safety standards.',
        mainCategory: 'Industrial Materials',
        category: 'Safety Equipment',
        packageSize: 'Various sizes',
        status: 'open'
      },
      {
        name: 'Custom Packaging Solution',
        description: 'Tailored packaging solutions for retail and industrial applications with custom branding options.',
        mainCategory: 'Packaging Solutions',
        category: 'Custom Packaging',
        packageSize: 'Custom sizes',
        status: 'open'
      }
    ];

    for (const productData of products) {
      const product = new Product({
        ...productData,
        slug: slugify(productData.name, { lower: true, strict: true }),
        images: []
      });
      await product.save();
    }

    console.log('Sample products created');
    console.log('Seed data completed successfully');
    
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();