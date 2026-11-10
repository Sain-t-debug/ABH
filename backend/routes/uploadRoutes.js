import express from 'express';
import { upload, handleUpload } from '../controllers/uploadController.js';
import { protect, isSeller } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post(
  '/',
  protect,
  isSeller,
  (req, res, next) => {
    upload.single('image')(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: err.message || 'File upload error'
        });
      }
      next();
    });
  },
  handleUpload
);

export default router;

