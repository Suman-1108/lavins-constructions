import express from 'express';
import {
  listModels,
  listAllModelsAdmin,
  createModel,
  updateModel,
  deleteModel,
} from '../controllers/model3dController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', listModels);
router.get('/admin/all', requireAdmin, listAllModelsAdmin);
router.post('/', requireAdmin, createModel);
router.put('/:id', requireAdmin, updateModel);
router.delete('/:id', requireAdmin, deleteModel);

export default router;
