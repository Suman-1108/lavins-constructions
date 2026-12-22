import express from 'express';
import { getOverview } from '../controllers/dashboardController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/overview', requireAdmin, getOverview);

export default router;
