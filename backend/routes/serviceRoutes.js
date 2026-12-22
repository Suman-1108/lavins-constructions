import express from 'express';
import {
  listServices,
  listAllServicesAdmin,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', listServices);
router.get('/admin/all', requireAdmin, listAllServicesAdmin);
router.get('/:slug', getServiceBySlug);
router.post('/', requireAdmin, createService);
router.put('/:id', requireAdmin, updateService);
router.delete('/:id', requireAdmin, deleteService);

export default router;
