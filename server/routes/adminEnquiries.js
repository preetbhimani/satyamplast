import express from 'express';
import { getEnquiries, getEnquiry, updateEnquiry, deleteEnquiry, exportExcel } from '../controllers/adminEnquiryController.js';
import { authenticateAdmin } from '../middleware/auth.js';

const router = express.Router();

// Apply authentication to all routes
router.use(authenticateAdmin);

router.get('/', getEnquiries);
router.get('/export/excel', exportExcel);
router.get('/:id', getEnquiry);
router.put('/:id', updateEnquiry);
router.delete('/:id', deleteEnquiry);

export default router;