import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Sparkles } from '../common/Icons';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { resolveImageUrl, handleImageError } from '../../utils/imageUtils';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!product) return null;

  const wishlisted = isInWishlist(product._id);
  const primaryImage = resolveImageUrl(product.images?.[0]?.url);
  const secondaryImage = resolveImageUrl(product.images?.[1]?.url || product.images?.[0]?.url);
  const isOutOfStock = product.stock <= 0;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;

  const formattedPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isOutOfStock) {
      const defaultSize = product.sizes?.[0] || 'Standard';
      addToCart(product, 1, defaultSize);
    }
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group relative bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] overflow-hidden shadow-lux hover:shadow-lux-hover transition-all duration-300 flex flex-col">
      {/* Image & Overlay Container */}
      <Link
        to={`/product/${product._id}`}
        className="relative block w-full aspect-square overflow-hidden bg-[#F7EBDD]/50"
      >
        <img
          src={primaryImage}
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 z-10 shadow-sm ${
            wishlisted
              ? 'bg-[#E98B50] text-white shadow-md'
              : 'bg-[#FFF9F1]/80 backdrop-blur-sm text-[#5A3517] hover:bg-[#FFF9F1] hover:text-[#E98B50]'
          }`}
        >
          <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBridal && (
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#5A3517] text-[#F3CD97] shadow-sm">
              Bridal
            </span>
          )}
          {product.isNewArrival && !product.isBridal && (
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#E98B50] text-white shadow-sm">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-red-800 text-white shadow-sm">
              Sale
            </span>
          )}
        </div>

        {/* Stock Alert Overlay if Out of Stock */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-3 py-1 bg-[#5A3517] text-white text-xs font-semibold uppercase tracking-widest rounded shadow">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Content Container */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-[#7A4D27] mb-1.5">
            <span className="uppercase tracking-widest font-medium text-[10px] text-[#C5A477]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-[#E98B50]">
              <Star className="w-3 h-3" fill="currentColor" />
              <span className="text-[11px] font-semibold text-[#5A3517]">
                {product.ratingsAverage ? product.ratingsAverage.toFixed(1) : '5.0'}
              </span>
            </div>
          </div>

          {/* Product Title */}
          <Link to={`/product/${product._id}`}>
            <h3 className="font-serif text-base sm:text-lg font-semibold text-[#5A3517] hover:text-[#E98B50] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Stock Availability indicator */}
          <div className="mt-1 mb-3">
            {isOutOfStock ? (
              <span className="text-[11px] text-red-700 font-medium">Sold Out</span>
            ) : product.stock <= 5 ? (
              <span className="text-[11px] text-[#E98B50] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E98B50] animate-ping" />
                Only {product.stock} pieces left
              </span>
            ) : (
              <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                In Stock &bull; Ready to Dispatch
              </span>
            )}
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-[#DCC8A9]/50 flex items-center justify-between gap-2">
          <div>
            {hasDiscount ? (
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold text-[#5A3517]">
                  {formattedPrice(product.discountPrice)}
                </span>
                <span className="text-xs text-[#7A4D27]/70 line-through">
                  {formattedPrice(product.price)}
                </span>
              </div>
            ) : (
              <span className="font-serif text-lg font-bold text-[#5A3517]">
                {formattedPrice(product.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleAddToCart}
            className={`px-3 py-2 rounded text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5 shadow-sm ${
              isOutOfStock
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] hover:shadow'
            }`}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}

