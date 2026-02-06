import Product from '../models/Product.js';
import slugify from 'slugify';
import { getPaginationParams, buildSearchQuery, formatPaginatedResponse } from '../utils/pagination.js';
import { generateProductExcel } from '../utils/excel.js';

export const getProducts = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { search, category, status } = req.query;

    let query = {};

    // Add search
    if (search) {
      const searchQuery = buildSearchQuery(search, ['name', 'description']);
      query = { ...query, ...searchQuery };
    }

    // Add filters
    if (category) query.category = category;
    if (status) query.status = status;

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalItems = await Product.countDocuments(query);

    res.json(formatPaginatedResponse(products, page, limit, totalItems));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, mainCategory, category, packageSize } = req.body;
    
    const slug = slugify(name, { lower: true, strict: true });
    
    const images = req.files ? req.files.filter(file => file.fieldname === 'images').map(file => `/uploads/products/${file.filename}`) : [];

    const product = new Product({
      name,
      slug,
      description,
      mainCategory,
      category,
      packageSize,
      images
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { name, description, mainCategory, category, packageSize, status } = req.body;
    
    const updateData = {
      name,
      description,
      mainCategory,
      category,
      packageSize,
      status
    };

    if (name) {
      updateData.slug = slugify(name, { lower: true, strict: true });
    }

    if (req.files && req.files.length > 0) {
      const imageFiles = req.files.filter(file => file.fieldname === 'images');
      if (imageFiles.length > 0) {
        updateData.images = imageFiles.map(file => `/uploads/products/${file.filename}`);
      }
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const exportExcel = async (req, res) => {
  try {
    const { search, category, status } = req.query;

    let query = {};
    if (search) {
      const searchQuery = buildSearchQuery(search, ['name', 'description']);
      query = { ...query, ...searchQuery };
    }
    if (category) query.category = category;
    if (status) query.status = status;

    const products = await Product.find(query).sort({ createdAt: -1 });
    const workbook = await generateProductExcel(products);

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=products.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};