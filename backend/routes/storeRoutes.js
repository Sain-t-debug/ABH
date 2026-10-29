import express from 'express';
import {
  getStoreSettings,
  updateStoreSettings
} from '../controllers/storeController.js';
import { protect, isSeller } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/settings', getStoreSettings);
router.put('/settings', protect, isSeller, updateStoreSettings);

export default router;

