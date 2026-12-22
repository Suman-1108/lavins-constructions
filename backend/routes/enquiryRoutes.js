import express from 'express';
import {
  createEnquiry,
  listEnquiries,
  updateEnquiry,
  deleteEnquiry,
  exportEnquiriesCsv,
} from '../controllers/enquiryController.js';
import { requireAdmin } from '../middleware/auth.js';
import { enquiryLimiter } from '../middleware/rateLimiter.js';
import { enquiryUpload } from '../middleware/upload.js';

const router = express.Router();

router.post('/', enquiryLimiter, enquiryUpload.array('documents', 5), createEnquiry);
router.get('/', requireAdmin, listEnquiries);
router.get('/export/csv', requireAdmin, exportEnquiriesCsv);
router.patch('/:id', requireAdmin, updateEnquiry);
router.delete('/:id', requireAdmin, deleteEnquiry);

export default router;
