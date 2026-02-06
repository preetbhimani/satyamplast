import express from 'express';
import { getProducts, getProductBySlug, createEnquiry, getSitemap, getRobots } from '../controllers/publicController.js';

const router = express.Router();

router.get('/products', getProducts);
router.get('/products/:slug', getProductBySlug);
router.post('/enquiries', createEnquiry);

// SEO routes
router.get('/sitemap.xml', getSitemap);
router.get('/robots.txt', getRobots);

export default router;