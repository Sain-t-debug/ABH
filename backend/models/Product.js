import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true
  },
  public_id: {
    type: String,
    default: ''
  },
  alt: {
    type: String,
    default: 'ADORNE BY HEEBA Jewelry'
  },
  isPrimary: {
    type: Boolean,
    default: false
  }
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true,
      maxlength: [150, 'Product name cannot exceed 150 characters']
    },
    slug: {
      type: String,
      lowercase: true,
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please provide a product description']
    },
    category: {
      type: String,
      required: [true, 'Please specify a category'],
      enum: {
        values: [
          'Rings',
          'Earrings',
          'Necklaces',
          'Bracelets',
          'Anklets',
          'Bridal Collection',
          'Perfumes',
          'More Accessories'
        ],
        message: '{VALUE} is not a supported boutique category'
      }
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price in Nigerian Naira (₦)'],
      min: [0, 'Price must be positive']
    },
    discountPrice: {
      type: Number,
      default: 0,
      min: [0, 'Discount price must be positive']
    },
    stock: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      min: [0, 'Stock cannot be negative'],
      default: 0
    },
    sku: {
      type: String,
      trim: true
    },
    materials: {
      type: [String],
      default: ['18K Gold Plated Stainless Steel', 'Hypoallergenic & Water Resistant']
    },
    sizes: {
      type: [String],
      default: ['Standard / Adjustable']
    },
    images: {
      type: [imageSchema],
      validate: [
        function (val) {
          return val.length > 0;
        },
        'A product must have at least one image'
      ]
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    isNewArrival: {
      type: Boolean,
      default: false
    },
    isBridal: {
      type: Boolean,
      default: false
    },
    status: {
      type: String,
      enum: ['published', 'draft', 'archived'],
      default: 'published'
    },
    ratingsAverage: {
      type: Number,
      default: 5.0,
      min: [1, 'Rating must be at least 1.0'],
      max: [5, 'Rating cannot exceed 5.0'],
      set: (val) => Math.round(val * 10) / 10
    },
    ratingsQuantity: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Slug generator (shared with controllers/seed script)
export const slugify = (value) =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^\w ]+/g, '')
    .replace(/\s+/g, '-');

productSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = slugify(this.name);
  }
  if (!this.sku) {
    this.sku = `ABH-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
  }
  next();
});

// Indexes for searching and filtering
productSchema.index({ slug: 1 });
productSchema.index({ status: 1, createdAt: -1 });
productSchema.index({ name: 'text', description: 'text', category: 'text' });
productSchema.index({ category: 1, status: 1, price: 1 });
productSchema.index({ isFeatured: 1, isNewArrival: 1, isBridal: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;

