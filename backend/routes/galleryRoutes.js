import express from 'express';
import {
  listGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', listGallery);
router.post('/', requireAdmin, createGalleryItem);
router.put('/:id', requireAdmin, updateGalleryItem);
router.delete('/:id', requireAdmin, deleteGalleryItem);

export default router;
