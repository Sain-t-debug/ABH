import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getSellerOrders,
  verifyPayment,
  updateFulfillmentStatus
} from '../controllers/orderController.js';
import { protect, isSeller } from '../middleware/authMiddleware.js';
import { orderLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Customer protected routes
router.post('/', protect, orderLimiter, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/:idOrNumber', protect, getOrderById);

// Seller protected routes
router.get('/seller/all', protect, isSeller, getSellerOrders);
router.patch('/:id/verify-payment', protect, isSeller, verifyPayment);
router.patch('/:id/fulfillment', protect, isSeller, updateFulfillmentStatus);

export default router;

