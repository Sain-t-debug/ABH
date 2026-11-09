import express from 'express';
import {
  getProducts,
  getProductByIdOrSlug,
  getCategories,
  getSellerProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateProductStatus
} from '../controllers/productController.js';
import { protect, isSeller } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public product listing & metadata
router.get('/', getProducts);
router.get('/meta/categories', getCategories);

// Seller protected routes (must be registered BEFORE /:idOrSlug so 'seller' is not matched as a slug)
router.get('/seller/all', protect, isSeller, getSellerProducts);
router.post('/', protect, isSeller, createProduct);
router.put('/:id', protect, isSeller, updateProduct);
router.delete('/:id', protect, isSeller, deleteProduct);
router.patch('/:id/status', protect, isSeller, updateProductStatus);

// Parameterized public routes (must be registered AFTER specific routes)
router.get('/:idOrSlug', getProductByIdOrSlug);

export default router;

