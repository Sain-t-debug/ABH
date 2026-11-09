import Product, { slugify } from '../models/Product.js';
import Review from '../models/Review.js';
import User from '../models/User.js';

// Escape user input before using it inside a MongoDB regex
const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc    Get all public products with search, filter, sort & pagination
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      inStock,
      featured,
      newArrival,
      bridal,
      sort,
      page = 1,
      limit = 12
    } = req.query;

    const query = { status: 'published' };

    // Search query
    if (search) {
      const safeSearch = escapeRegex(search);
      query.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { description: { $regex: safeSearch, $options: 'i' } },
        { category: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // In stock filter
    if (inStock === 'true') {
      query.stock = { $gt: 0 };
    }

    // Flags
    if (featured === 'true') query.isFeatured = true;
    if (newArrival === 'true') query.isNewArrival = true;
    if (bridal === 'true') query.isBridal = true;

    // Sorting
    let sortOption = { createdAt: -1 }; // default newest
    if (sort === 'price-asc') sortOption = { price: 1 };
    else if (sort === 'price-desc') sortOption = { price: -1 };
    else if (sort === 'rating') sortOption = { ratingsAverage: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 12;
    const skip = (pageNum - 1) * limitNum;

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID or Slug
// @route   GET /api/products/:idOrSlug
// @access  Public
export const getProductByIdOrSlug = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;

    let product;
    // Public storefront: never expose draft or archived products.
    if (idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findOne({ _id: idOrSlug, status: 'published' });
    } else {
      product = await Product.findOne({ slug: idOrSlug, status: 'published' });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Fetch approved customer reviews for this product
    const reviews = await Review.find({
      product: product._id,
      status: 'approved'
    })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      product,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get product category statistics
// @route   GET /api/products/meta/categories
// @access  Public
export const getCategories = async (req, res, next) => {
  try {
    const categories = [
      'Rings',
      'Earrings',
      'Necklaces',
      'Bracelets',
      'Anklets',
      'Bridal Collection',
      'Perfumes',
      'More Accessories'
    ];

    const stats = await Product.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const countMap = {};
    stats.forEach((item) => {
      countMap[item._id] = item.count;
    });

    const categoryData = categories.map((cat) => ({
      name: cat,
      count: countMap[cat] || 0
    }));

    res.status(200).json({
      success: true,
      categories: categoryData
    });
  } catch (error) {
    next(error);
  }
};

// ----------------- SELLER ONLY CONTROLLERS -----------------

// @desc    Get all products for seller dashboard (includes drafts & archived)
// @route   GET /api/products/seller/all
// @access  Private (Seller only)
export const getSellerProducts = async (req, res, next) => {
  try {
    const { status, category, search } = req.query;
    const query = {};

    if (status && status !== 'all') query.status = status;
    if (category && category !== 'all') query.category = category;
    if (search) {
      const safeSearch = escapeRegex(search);
      query.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { sku: { $regex: safeSearch, $options: 'i' } }
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    const lowStockCount = await Product.countDocuments({ stock: { $lte: 5 } });

    res.status(200).json({
      success: true,
      count: products.length,
      lowStockCount,
      products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private (Seller only)
export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      category,
      price,
      discountPrice,
      stock,
      materials,
      sizes,
      images,
      isFeatured,
      isNewArrival,
      isBridal,
      status
    } = req.body;

    if (!name || !description || !category || price === undefined || stock === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required product information (name, description, category, price, stock)'
      });
    }

    if (!images || !Array.isArray(images) || images.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one product image is required'
      });
    }

    const product = await Product.create({
      name,
      description,
      category,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : 0,
      stock: Number(stock),
      materials: materials || ['18K Gold Plated Stainless Steel'],
      sizes: sizes || ['Standard'],
      images,
      isFeatured: !!isFeatured,
      isNewArrival: !!isNewArrival,
      isBridal: !!isBridal,
      status: status || 'published'
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update existing product
// @route   PUT /api/products/:id
// @access  Private (Seller only)
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const updates = { ...req.body };

    // Never let the client overwrite derived/computed fields.
    delete updates.slug;
    delete updates.sku;
    delete updates.ratingsAverage;
    delete updates.ratingsQuantity;

    // Regenerate the URL slug whenever the name changes, because
    // findByIdAndUpdate() does not run the document pre('save') hook.
    if (updates.name) {
      updates.slug = slugify(updates.name);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product: updatedProduct
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Seller only)
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    // Cascade cleanup: remove the product's reviews and wishlist references so
    // no orphaned documents or broken wishlist entries remain.
    await Review.deleteMany({ product: product._id });
    await User.updateMany(
      { wishlist: product._id },
      { $pull: { wishlist: product._id } }
    );

    res.status(200).json({
      success: true,
      message: 'Product permanently removed from catalog'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Archive or toggle product status
// @route   PATCH /api/products/:id/status
// @access  Private (Seller only)
export const updateProductStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['published', 'draft', 'archived'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be published, draft, or archived'
      });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: `Product status updated to ${status}`,
      product
    });
  } catch (error) {
    next(error);
  }
};

