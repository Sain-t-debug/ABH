import express from 'express';
import { upload, handleUpload } from '../controllers/uploadController.js';
import { protect, isSeller } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, isSeller, upload.single('image'), handleUpload);

export default router;

