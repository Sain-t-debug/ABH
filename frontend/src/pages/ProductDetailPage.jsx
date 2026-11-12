import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Star,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  ChevronRight,
  ArrowRight,
  Plus,
  Minus,
  WhatsApp
} from '../components/common/Icons';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { resolveImageUrl, handleImageError } from '../utils/imageUtils';
import { findFeaturedProduct } from '../data/featuredCatalog';

export default function ProductDetailPage() {
  const { id } = useParams();
  const fallbackProduct = findFeaturedProduct(id);
  const [product, setProduct] = useState(fallbackProduct);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(!fallbackProduct);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(fallbackProduct?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);

  // Review Form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMessage, setReviewMessage] = useState(null);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    let isCancelled = false;
    const initialMatch = findFeaturedProduct(id);
    if (initialMatch) {
      setProduct(initialMatch);
      if (initialMatch.sizes?.length > 0 && !selectedSize) {
        setSelectedSize(initialMatch.sizes[0]);
      }
    }

    const fetchProductData = async () => {
      try {
        const res = await api.getProduct(id);
        if (!isCancelled && res.success && res.product) {
          setProduct(res.product);
          setReviews(res.reviews || []);
          if (res.product.sizes?.length > 0) {
            setSelectedSize(res.product.sizes[0]);
          }
        }
      } catch (err) {
        if (!isCancelled) {
          console.warn('Backend product fetch notice (using catalog data):', err.message);
          if (initialMatch) {
            setProduct(initialMatch);
          }
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    fetchProductData();
    return () => {
      isCancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF4ED] py-16 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#C5A477] animate-spin mx-auto" />
          <p className="font-serif text-lg text-[#5A3517]">Unveiling Masterpiece...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF4ED] py-20 text-center">
        <h2 className="font-serif text-2xl text-[#5A3517] mb-4">Product Not Found</h2>
        <Link
          to="/shop"
          className="px-6 py-2.5 bg-[#F3CD97] text-[#5A3517] font-semibold text-xs tracking-wider uppercase rounded"
        >
          Return to Boutique
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product._id);
  const isOutOfStock = product.stock <= 0;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const activeImage = resolveImageUrl(
    product.images?.[activeImageIndex]?.url || product.images?.[0]?.url
  );

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  const handleAddToCart = () => {
    if (!isOutOfStock) {
      addToCart(product, quantity, selectedSize || 'Standard');
    }
  };

  const buildDirectWhatsAppUrl = () => {
    const currentPrice =
      product.discountPrice > 0 && product.discountPrice < product.price
        ? product.discountPrice
        : product.price;
    const itemTotal = currentPrice * quantity;
    const msg = `Hello Heeba, I would like to order *${product.name}* from ADORNE BY HEEBA ✨\n\n• Unit Price: ${formattedPrice(currentPrice)}\n• Quantity: ${quantity}${selectedSize ? `\n• Size/Variant: ${selectedSize}` : ''}\n• Total Amount: ${formattedPrice(itemTotal)}\n\nPlease confirm availability and provide payment details. Thank you!`;
    return `https://wa.me/2347064226765?text=${encodeURIComponent(msg)}`;
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return;

    setSubmittingReview(true);
    setReviewMessage(null);
    try {
      const res = await api.createReview({
        productId: product._id,
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment
      });

      if (res.success) {
        setReviewMessage({
          type: 'success',
          text: 'Thank you! Your review has been submitted for moderation and will appear once approved by Heeba.'
        });
        setReviewTitle('');
        setReviewComment('');
      }
    } catch (err) {
      setReviewMessage({
        type: 'error',
        text: err.message || 'Failed to submit review'
      });
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-8 sm:py-14 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[#7A4D27] mb-8">
          <Link to="/" className="hover:text-[#5A3517]">Home</Link>
          <ChevronRight className="w-3 h-3 text-[#C5A477]" />
          <Link to="/shop" className="hover:text-[#5A3517]">Boutique</Link>
          <ChevronRight className="w-3 h-3 text-[#C5A477]" />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#5A3517]">
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3 text-[#C5A477]" />
          <span className="text-[#5A3517] font-semibold truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-10 shadow-lux">
          {/* Gallery Column (Images) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Primary Display Image */}
            <div className="relative aspect-square rounded-xl overflow-hidden border border-[#DCC8A9] bg-[#FAF4ED]">
              <img
                src={activeImage}
                alt={product.name}
                onError={handleImageError}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`absolute top-4 right-4 p-2.5 rounded-full shadow-md transition-all ${
                  wishlisted
                    ? 'bg-[#E98B50] text-white'
                    : 'bg-[#FFF9F1]/80 backdrop-blur-sm text-[#5A3517] hover:bg-[#FFF9F1]'
                }`}
                aria-label="Toggle Wishlist"
              >
                <Heart className="w-5 h-5" fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Thumbnail Selectors */}
            {product.images && product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImageIndex === idx
                        ? 'border-[#C5A477] shadow-sm'
                        : 'border-[#DCC8A9]/60 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={resolveImageUrl(img.url)}
                      alt={img.alt || `Thumbnail ${idx}`}
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Purchase Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.25em] font-bold text-[#C5A477]">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 text-[#E98B50]">
                  <Star className="w-4 h-4" fill="currentColor" />
                  <span className="font-semibold text-sm text-[#5A3517]">
                    {product.ratingsAverage ? product.ratingsAverage.toFixed(1) : '5.0'}
                  </span>
                  <span className="text-[#7A4D27]">
                    ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                  </span>
                </div>
              </div>

              {/* Title & SKU */}
              <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal leading-tight">
                {product.name}
              </h1>

              <p className="text-xs text-[#7A4D27]/80 uppercase tracking-widest">
                SKU: {product.sku || 'ABH-EXCLUSIVE'}
              </p>

              {/* Price */}
              <div className="py-2 border-y border-[#DCC8A9]/50 flex items-baseline gap-3">
                {hasDiscount ? (
                  <>
                    <span className="font-serif text-3xl font-bold text-[#5A3517]">
                      {formattedPrice(product.discountPrice)}
                    </span>
                    <span className="text-sm text-[#7A4D27]/60 line-through">
                      {formattedPrice(product.price)}
                    </span>
                    <span className="text-xs uppercase font-bold text-[#E98B50] bg-[#E98B50]/10 px-2 py-0.5 rounded">
                      Special Offer
                    </span>
                  </>
                ) : (
                  <span className="font-serif text-3xl font-bold text-[#5A3517]">
                    {formattedPrice(product.price)}
                  </span>
                )}
              </div>

              {/* Stock Status Indicator */}
              <div>
                {isOutOfStock ? (
                  <span className="inline-block px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded">
                    Sold Out
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-semibold rounded">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700" />
                    In Stock &bull; Ready to Dispatch
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-[#7A4D27] font-light leading-relaxed">
                {product.description}
              </p>

              {/* Materials */}
              {product.materials && product.materials.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5A3517]">
                    Artisanal Specifications:
                  </span>
                  <ul className="text-xs text-[#7A4D27] space-y-1">
                    {product.materials.map((mat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A477]" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Sizes / Variants Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#5A3517] block">
                    Select Size / Contouring:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`px-4 py-2 text-xs rounded-lg border font-medium transition-all ${
                          selectedSize === s
                            ? 'bg-[#F3CD97] border-[#C5A477] text-[#5A3517] font-bold shadow-sm'
                            : 'bg-[#FAF4ED] border-[#DCC8A9] text-[#7A4D27] hover:border-[#C5A477]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector & Add to Cart */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                {/* Quantity */}
                <div className="inline-flex items-center justify-between border border-[#DCC8A9] bg-[#FAF4ED] rounded-lg p-1.5 sm:w-36">
                  <button
                    type="button"
                    disabled={quantity <= 1 || isOutOfStock}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 text-[#5A3517] disabled:opacity-40 hover:bg-[#FFF9F1] rounded"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-semibold text-[#5A3517] px-3">{quantity}</span>
                  <button
                    type="button"
                    disabled={quantity >= 20 || isOutOfStock}
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1.5 text-[#5A3517] disabled:opacity-40 hover:bg-[#FFF9F1] rounded"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add To Cart Button */}
                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 px-6 rounded-lg font-semibold text-xs tracking-[0.2em] uppercase transition-all shadow-md flex items-center justify-center gap-2 ${
                    isOutOfStock
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517]'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isOutOfStock ? 'Sold Out' : 'Add to Shopping Bag'}</span>
                </button>
              </div>

              {/* Instant WhatsApp Order Button */}
              <div className="pt-2">
                <a
                  href={buildDirectWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-lg font-bold text-xs tracking-wider uppercase transition-all shadow-sm bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center gap-2 text-center"
                >
                  <WhatsApp className="w-4 h-4 text-white" />
                  <span>
                    Buy via WhatsApp (
                    {formattedPrice(
                      (product.discountPrice > 0 && product.discountPrice < product.price
                        ? product.discountPrice
                        : product.price) * quantity
                    )}
                    )
                  </span>
                </a>
              </div>

              {/* Direct Offline Payment Assurance */}
              <div className="mt-4 p-3.5 bg-[#FAF4ED] rounded-xl border border-[#DCC8A9] flex items-center gap-3 text-xs text-[#7A4D27]">
                <ShieldCheck className="w-5 h-5 text-[#C5A477] shrink-0" />
                <span>
                  <strong>Verified Offline Payment:</strong> Complete order &bull; Pay securely via Nigerian Bank Transfer &bull; Verified manually by Heeba before dispatch.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews & Testimonials Section */}
        <div className="mt-16 bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-10 shadow-lux">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-[#DCC8A9]/60 gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#5A3517]">
                Customer Reviews
              </h2>
              <p className="text-xs text-[#7A4D27] mt-1">
                Only genuine, approved customer reviews from verified patrons.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-[#FAF4ED] px-4 py-2 rounded-lg border border-[#DCC8A9]">
              <Star className="w-5 h-5 text-[#E98B50]" fill="currentColor" />
              <span className="font-serif text-xl font-bold text-[#5A3517]">
                {product.ratingsAverage ? product.ratingsAverage.toFixed(1) : '5.0'}
              </span>
              <span className="text-xs text-[#7A4D27]">
                ({reviews.length} approved)
              </span>
            </div>
          </div>

          {/* List of Approved Reviews */}
          <div className="py-8 space-y-6">
            {reviews.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="p-5 bg-[#FAF4ED] rounded-xl border border-[#DCC8A9] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-[#E98B50]">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5"
                            fill={i < rev.rating ? 'currentColor' : 'none'}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#7A4D27]">
                        {new Date(rev.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-sm text-[#5A3517]">
                      {rev.title}
                    </h4>
                    <p className="text-xs text-[#7A4D27] leading-relaxed">
                      "{rev.comment}"
                    </p>
                    <p className="text-[11px] font-semibold text-[#C5A477] pt-1">
                      &mdash; {rev.user?.name || 'Verified Patron'}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center py-6 text-xs text-[#7A4D27]">
                No customer reviews have been published for this piece yet. Be the first to share your experience!
              </p>
            )}
          </div>

          {/* Submit a Review Form */}
          <div className="mt-8 pt-8 border-t border-[#DCC8A9]/60">
            <h3 className="font-serif text-lg text-[#5A3517] font-semibold mb-3">
              Leave a Review
            </h3>

            {isAuthenticated ? (
              <form onSubmit={handleReviewSubmit} className="space-y-4 max-w-xl">
                {reviewMessage && (
                  <div
                    className={`p-3 rounded-lg text-xs font-medium ${
                      reviewMessage.type === 'success'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {reviewMessage.text}
                  </div>
                )}

                <div>
                  <label className="text-xs font-medium text-[#5A3517] block mb-1">
                    Rating (1 to 5 Stars)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="text-[#E98B50] p-1 focus:outline-none"
                      >
                        <Star
                          className="w-5 h-5"
                          fill={star <= reviewRating ? 'currentColor' : 'none'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#5A3517] block mb-1">
                    Review Headline
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Stunning craftsmanship and luster"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-xs text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-[#5A3517] block mb-1">
                    Your Experience
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about the weight, finish, and feel of wearing this piece..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-xs text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-6 py-2.5 bg-[#5A3517] text-[#F3CD97] font-semibold text-xs uppercase tracking-widest rounded hover:bg-[#3D230E] transition-colors"
                >
                  {submittingReview ? 'Submitting...' : 'Submit for Moderation'}
                </button>
              </form>
            ) : (
              <div className="p-4 bg-[#FAF4ED] rounded-lg border border-[#DCC8A9] text-xs text-[#7A4D27]">
                Please{' '}
                <Link to="/login" className="font-bold text-[#E98B50] underline">
                  sign in to your customer account
                </Link>{' '}
                to submit an authentic review for this piece.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

