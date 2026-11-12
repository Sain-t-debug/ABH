import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  WhatsApp
} from '../components/common/Icons';
import { useCart } from '../context/CartContext';
import { resolveImageUrl, handleImageError } from '../utils/imageUtils';

export default function CartPage() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    shippingFee,
    total,
    itemCount
  } = useCart();

  const navigate = useNavigate();

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF4ED] py-20 border-b border-[#DCC8A9]/50">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-[#FFF9F1] rounded-full border border-[#DCC8A9] flex items-center justify-center mx-auto mb-6 shadow-sm">
            <ShoppingBag className="w-10 h-10 text-[#C5A477]" />
          </div>
          <h1 className="font-serif text-3xl text-[#5A3517] font-normal mb-3">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-sm text-[#7A4D27] font-light mb-8 max-w-sm mx-auto">
            You haven't added any handcrafted jewelry pieces yet. Explore our curated collections to find your signature piece.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded shadow-lux transition-all"
          >
            <span>EXPLORE COLLECTIONS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-10 sm:py-16 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 pb-4 border-b border-[#DCC8A9]/60 gap-2">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517]">
              Your Shopping Bag
            </h1>
            <p className="text-xs text-[#7A4D27] mt-1 font-light">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} ready for Order processing
            </p>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-red-700 hover:text-red-900 uppercase tracking-wider font-semibold transition-colors"
          >
            Clear Entire Bag
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => {
              const product = item.product;
              const unitPrice =
                product.discountPrice > 0 ? product.discountPrice : product.price;
              const itemTotal = unitPrice * item.quantity;
              const primaryImage = resolveImageUrl(product.images?.[0]?.url);

              return (
                <div
                  key={`${product._id}-${item.size}`}
                  className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center gap-5 justify-between"
                >
                  {/* Thumbnail & Title */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={primaryImage}
                      alt={product.name}
                      onError={handleImageError}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover border border-[#DCC8A9]"
                    />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#C5A477]">
                        {product.category}
                      </span>
                      <Link to={`/product/${product._id}`}>
                        <h3 className="font-serif text-base sm:text-lg font-semibold text-[#5A3517] hover:text-[#E98B50] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-[#7A4D27] mt-0.5">
                        Size: <span className="font-medium text-[#5A3517]">{item.size}</span>
                      </p>
                      <p className="text-xs text-[#7A4D27] sm:hidden mt-1 font-semibold">
                        {formattedPrice(unitPrice)} each
                      </p>
                    </div>
                  </div>

                  {/* Quantity & Item Total & Remove */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-[#DCC8A9]/50">
                    {/* Quantity Selector */}
                    <div className="inline-flex items-center border border-[#DCC8A9] bg-[#FAF4ED] rounded-lg p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(product._id, item.size, item.quantity - 1)
                        }
                        className="p-1 text-[#5A3517] hover:bg-[#FFF9F1] rounded"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-semibold text-[#5A3517] px-2.5">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        disabled={item.quantity >= 20}
                        onClick={() =>
                          updateQuantity(product._id, item.size, item.quantity + 1)
                        }
                        className="p-1 text-[#5A3517] disabled:opacity-40 hover:bg-[#FFF9F1] rounded"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <span className="font-serif text-base font-bold text-[#5A3517] block">
                        {formattedPrice(itemTotal)}
                      </span>
                      <span className="text-[11px] text-[#7A4D27] hidden sm:block">
                        {formattedPrice(unitPrice)} ea
                      </span>
                    </div>

                    {/* Remove button */}
                    <button
                      type="button"
                      onClick={() => removeFromCart(product._id, item.size)}
                      className="p-1.5 text-[#7A4D27] hover:text-red-700 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* WhatsApp & Bank Transfer Information Banner */}
            <div className="p-4 bg-[#F7EBDD] rounded-xl border border-[#DCC8A9] flex items-start gap-3 text-xs text-[#7A4D27]">
              <WhatsApp className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#5A3517] mb-1">
                  Seamless WhatsApp Checkout &amp; Direct Confirmation
                </p>
                <p className="leading-relaxed">
                  Proceed to checkout to enter your delivery address. The final button will open WhatsApp with an automatic message containing your items, individual prices, and order total for quick seller confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-4">
            <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 shadow-lux sticky top-28 space-y-6">
              <h2 className="font-serif text-xl text-[#5A3517] pb-3 border-b border-[#DCC8A9]">
                Order Summary
              </h2>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-[#7A4D27]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#5A3517]">
                    {formattedPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-[#7A4D27]">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-[#5A3517]">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-bold uppercase tracking-wider">
                        Free
                      </span>
                    ) : (
                      formattedPrice(shippingFee)
                    )}
                  </span>
                </div>

                {subtotal < 100000 && (
                  <p className="text-[11px] text-[#C5A477] bg-[#FAF4ED] p-2 rounded border border-[#DCC8A9]/50">
                    ✨ Add {formattedPrice(100000 - subtotal)} more to enjoy complimentary Lagos delivery!
                  </p>
                )}

                <div className="pt-3 border-t border-[#DCC8A9] flex justify-between text-sm">
                  <span className="font-semibold text-[#5A3517]">Total</span>
                  <span className="font-serif text-xl font-bold text-[#5A3517]">
                    {formattedPrice(total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded-lg shadow-md transition-all flex items-center justify-center gap-2 group"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#166534] font-semibold">
                <WhatsApp className="w-4 h-4 text-[#25D366]" />
                <span>Finalize on WhatsApp directly with seller</span>
              </div>

              <div className="text-center">
                <Link
                  to="/shop"
                  className="text-xs text-[#7A4D27] hover:text-[#5A3517] uppercase tracking-wider font-medium"
                >
                  &larr; Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

