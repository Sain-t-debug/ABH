import Review from '../models/Review.js';
import Product from '../models/Product.js';

// @desc    Submit a product review (Default status: pending)
// @route   POST /api/reviews
// @access  Private (Customer or Seller)
export const createReview = async (req, res, next) => {
  try {
    const { productId, rating, title, comment } = req.body;

    if (!productId || !rating || !title || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide product ID, star rating (1-5), title, and review comment'
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if customer already reviewed this product
    const existingReview = await Review.findOne({
      product: productId,
      user: req.user._id
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already submitted a review for this jewelry piece.'
      });
    }

    const review = await Review.create({
      product: productId,
      user: req.user._id,
      rating: Number(rating),
      title: title.trim(),
      comment: comment.trim(),
      status: 'pending' // Requires seller verification and approval
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback! Your review has been submitted for moderation and will appear once approved.',
      review
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get approved customer reviews for the landing page
// @route   GET /api/reviews/featured
// @access  Public
export const getFeaturedReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ status: 'approved', rating: { $gte: 4 } })
      .populate('user', 'name')
      .populate('product', 'name images')
      .sort({ createdAt: -1 })
      .limit(6);

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// ----------------- SELLER ONLY CONTROLLERS -----------------

// @desc    Get all reviews for moderation (Seller only)
// @route   GET /api/reviews/seller/all
// @access  Private (Seller only)
export const getSellerReviews = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const reviews = await Review.find(query)
      .populate('user', 'name email')
      .populate('product', 'name images')
      .sort({ createdAt: -1 });

    const pendingCount = await Review.countDocuments({ status: 'pending' });

    res.status(200).json({
      success: true,
      count: reviews.length,
      pendingCount,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve or reject a review (Seller only)
// @route   PATCH /api/reviews/:id/status
// @access  Private (Seller only)
export const updateReviewStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be approved, rejected, or pending'
      });
    }

    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    review.status = status;
    await review.save();

    // Recalculate average rating on product
    await Review.calcAverageRatings(review.product);

    res.status(200).json({
      success: true,
      message: `Review has been marked as ${status}`,
      review
    });
  } catch (error) {
    next(error);
  }
};

