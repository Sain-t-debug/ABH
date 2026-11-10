import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from '../components/common/Icons';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { resolveImageUrl, handleImageError } from '../utils/imageUtils';

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF4ED] py-20 border-b border-[#DCC8A9]/50">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-[#FFF9F1] rounded-full border border-[#DCC8A9] flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Heart className="w-10 h-10 text-[#C5A477]" />
          </div>
          <h1 className="font-serif text-3xl text-[#5A3517] font-normal mb-3">
            Your Wishlist is Empty
          </h1>
          <p className="text-sm text-[#7A4D27] font-light mb-8 max-w-sm mx-auto">
            Save your favorite jewelry pieces here so you can revisit them anytime or add them directly to your shopping bag.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded shadow-lux transition-all"
          >
            <span>DISCOVER JEWELRY</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-10 sm:py-16 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 pb-4 border-b border-[#DCC8A9]/60">
          <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517]">
            Saved Wishlist
          </h1>
          <p className="text-xs text-[#7A4D27] mt-1 font-light">
            {wishlist.length} {wishlist.length === 1 ? 'creation' : 'creations'} saved for future indulgence
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map((item) => {
            const product = item;
            const primaryImage = resolveImageUrl(product.images?.[0]?.url);
            const isOutOfStock = product.stock <= 0;
            const price =
              product.discountPrice > 0 ? product.discountPrice : product.price;

            return (
              <div
                key={product._id}
                className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] overflow-hidden shadow-lux hover:shadow-lux-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden bg-[#FAF4ED]">
                    <img
                      src={primaryImage}
                      alt={product.name}
                      onError={handleImageError}
                      className="w-full h-full object-cover object-center"
                    />
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(product._id)}
                      className="absolute top-3 right-3 p-2 bg-[#FFF9F1]/80 hover:bg-[#FFF9F1] text-red-700 rounded-full shadow-sm transition-all"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A477]">
                      {product.category}
                    </span>
                    <Link to={`/product/${product._id}`}>
                      <h3 className="font-serif text-base font-semibold text-[#5A3517] hover:text-[#E98B50] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="font-serif text-base font-bold text-[#5A3517]">
                      {formattedPrice(price)}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={() => {
                      addToCart(product, 1, product.sizes?.[0] || 'Standard');
                      removeFromWishlist(product._id);
                    }}
                    className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      isOutOfStock
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517]'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{isOutOfStock ? 'Sold Out' : 'Move to Bag'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

