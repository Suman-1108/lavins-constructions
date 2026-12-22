import express from 'express';
import {
  listInteriors,
  createInterior,
  updateInterior,
  deleteInterior,
} from '../controllers/interiorController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', listInteriors);
router.post('/', requireAdmin, createInterior);
router.put('/:id', requireAdmin, updateInterior);
router.delete('/:id', requireAdmin, deleteInterior);

export default router;
