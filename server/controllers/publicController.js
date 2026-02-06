import Product from '../models/Product.js';
import Enquiry from '../models/Enquiry.js';
import { sendEnquiryEmail } from '../utils/email.js';
import { getPaginationParams, buildSearchQuery, formatPaginatedResponse } from '../utils/pagination.js';
import { generateSitemap } from '../utils/sitemap.js';

export const getProducts = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { search, category } = req.query;

    let query = { status: 'open' };

    // Add search
    if (search) {
      const searchQuery = buildSearchQuery(search, ['name', 'description']);
      query = { ...query, ...searchQuery };
    }

    // Add category filter
    if (category) {
      query.category = category;
    }

    const products = await Product.find(query)
      .select('name slug category packageSize images createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalItems = await Product.countDocuments(query);

    // Add SEO headers
    res.set({
      'Cache-Control': 'public, max-age=300', // 5 minutes cache
      'X-Robots-Tag': 'index, follow'
    });

    res.json(formatPaginatedResponse(products, page, limit, totalItems));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ 
      slug: req.params.slug, 
      status: 'open' 
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Add SEO headers
    res.set({
      'Cache-Control': 'public, max-age=600', // 10 minutes cache
      'X-Robots-Tag': 'index, follow',
      'Last-Modified': product.updatedAt.toUTCString()
    });

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createEnquiry = async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    await enquiry.save();

    // Populate product if productId exists
    await enquiry.populate('productId');

    // Send email notification
    try {
      await sendEnquiryEmail(enquiry, enquiry.productId);
      console.log('Email sent successfully');
    } catch (emailError) {
      console.error('Email error:', emailError);
      // Continue without failing - email is optional
    }

    res.status(201).json({
      message: 'Enquiry submitted successfully',
      enquiry: {
        enquiryId: enquiry.enquiryId,
        name: enquiry.name,
        company: enquiry.company
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getSitemap = async (req, res) => {
  try {
    const sitemap = await generateSitemap();
    if (!sitemap) {
      return res.status(500).json({ message: 'Error generating sitemap' });
    }
    
    res.set('Content-Type', 'application/xml');
    res.send(sitemap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRobots = (req, res) => {
  const robots = `User-agent: *
Allow: /

# Disallow admin pages
Disallow: /admin/
Disallow: /admin/*

# Allow important pages
Allow: /
Allow: /products
Allow: /products/*
Allow: /about
Allow: /contact

# Sitemap location
Sitemap: https://satyamplast.com/sitemap.xml

# Crawl delay
Crawl-delay: 1`;
  
  res.set('Content-Type', 'text/plain');
  res.send(robots);
};