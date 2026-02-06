import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Product from '../models/Product.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://satyamplast:Preet%409472@cluster0.ec8zoeu.mongodb.net/satyamplast?retryWrites=true&w=majority');
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const generateSitemap = async () => {
  try {
    await connectDB();
    
    const products = await Product.find({ status: 'open' }).select('slug updatedAt');
    
    const staticPages = [
      {
        url: '/',
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'weekly',
        priority: '1.0'
      },
      {
        url: '/products',
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'daily',
        priority: '0.9'
      },
      {
        url: '/about',
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'monthly',
        priority: '0.8'
      },
      {
        url: '/contact',
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'monthly',
        priority: '0.8'
      }
    ];

    const productPages = products.map(product => ({
      url: `/products/${product.slug}`,
      lastmod: product.updatedAt.toISOString().split('T')[0],
      changefreq: 'weekly',
      priority: '0.7'
    }));

    const allPages = [...staticPages, ...productPages];

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    allPages.forEach(page => {
      sitemap += `
  <url>
    <loc>https://satyamplast.com${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    });

    sitemap += `
</urlset>`;

    // Write to client public directory
    const clientPublicPath = path.join(__dirname, '../../client/public/sitemap.xml');
    fs.writeFileSync(clientPublicPath, sitemap);
    
    console.log(`✅ Sitemap generated with ${allPages.length} URLs`);
    console.log(`📁 Saved to: ${clientPublicPath}`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error generating sitemap:', error);
    process.exit(1);
  }
};

generateSitemap();