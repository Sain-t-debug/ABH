import express from 'express';
import {
  createReview,
  getFeaturedReviews,
  getSellerReviews,
  updateReviewStatus
} from '../controllers/reviewController.js';
import { protect, isSeller } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/featured', getFeaturedReviews);

// Customer protected routes
router.post('/', protect, createReview);

// Seller protected routes
router.get('/seller/all', protect, isSeller, getSellerReviews);
router.patch('/:id/status', protect, isSeller, updateReviewStatus);

export default router;

