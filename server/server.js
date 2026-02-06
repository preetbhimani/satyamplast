import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Routes
import publicRoutes from './routes/public.js';
import adminAuthRoutes from './routes/adminAuth.js';
import adminProductRoutes from './routes/adminProducts.js';
import adminEnquiryRoutes from './routes/adminEnquiries.js';

// Middleware
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api', publicRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin/products', adminProductRoutes);
app.use('/api/admin/enquiries', adminEnquiryRoutes);

// Error handling
app.use(errorHandler);

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    console.log('\n=== SOLUTION ===');
    console.log('1. Go to MongoDB Atlas Dashboard');
    console.log('2. Navigate to Network Access');
    console.log('3. Click "Add IP Address"');
    console.log('4. Select "Allow Access from Anywhere" (0.0.0.0/0)');
    console.log('5. Or add your current IP address');
    console.log('================\n');
    
    // Don't exit, keep trying to connect
    setTimeout(() => {
      console.log('Retrying MongoDB connection...');
      mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
          console.log('Connected to MongoDB on retry');
          app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
          });
        })
        .catch(() => {
          console.log('Still unable to connect. Please check MongoDB Atlas settings.');
        });
    }, 10000);
  });