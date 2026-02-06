import Product from '../models/Product.js';

export const generateSitemap = async () => {
  try {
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

    return sitemap;
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return null;
  }
};