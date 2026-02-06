import express from 'express';
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, exportExcel } from '../controllers/adminProductController.js';
import { authenticateAdmin } from '../middleware/auth.js';
import { uploadProductImages } from '../utils/upload.js';

const router = express.Router();

// Apply authentication to all routes
router.use(authenticateAdmin);

router.get('/', getProducts);
router.get('/export/excel', exportExcel);
router.get('/:id', getProduct);
router.post('/', uploadProductImages, createProduct);
router.put('/:id', uploadProductImages, updateProduct);
router.delete('/:id', deleteProduct);

export default router;