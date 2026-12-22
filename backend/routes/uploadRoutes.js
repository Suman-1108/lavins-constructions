import express from 'express';
import { uploadMedia } from '../controllers/uploadController.js';
import { requireAdmin } from '../middleware/auth.js';
import { adminMediaUpload } from '../middleware/upload.js';

const router = express.Router();

router.post('/', requireAdmin, adminMediaUpload.array('files', 12), uploadMedia);

export default router;
