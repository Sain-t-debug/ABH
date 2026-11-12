import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShoppingBag, CheckCircle, WhatsApp } from '../components/common/Icons';
import { useCart } from '../context/CartContext';
import { FEATURED_CATALOG_PRODUCTS } from '../data/featuredCatalog';

export default function CollectionsPage() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  const handleQuickAdd = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes?.[0] || 'Standard';
    addToCart(product, 1, defaultSize);
    setAddedId(product._id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-12 sm:py-20 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A477] mb-2">
            Thematic Showcases
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#5A3517] font-normal">
            Signature Collections
          </h1>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto mt-4 mb-3" />
          <p className="text-sm text-[#7A4D27] font-light">
            Each curated series captures a distinct facet of modern feminine grace, fine Swiss horology, and prestigious Arabian perfumery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURED_CATALOG_PRODUCTS.map((product) => {
            const currentPrice =
              product.discountPrice > 0 && product.discountPrice < product.price
                ? product.discountPrice
                : product.price;

            const whatsAppUrl = `https://wa.me/2347064226765?text=${encodeURIComponent(
              `Hello Heeba, I would like to order *${product.name}* (${formattedPrice(currentPrice)}) from ADORNE BY HEEBA ✨. Please confirm availability and send payment details.`
            )}`;

            return (
              <div
                key={product._id}
                className="group bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] overflow-hidden shadow-lux hover:shadow-lux-hover transition-all flex flex-col justify-between"
              >
                {/* Image Link */}
                <Link
                  to={`/product/${product._id}`}
                  className="relative aspect-video overflow-hidden block bg-[#F7EBDD]/40"
                >
                  <img
                    src={product.images[0]?.url}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#5A3517] text-[#F3CD97] text-[10px] uppercase font-bold tracking-widest rounded shadow-sm">
                    {product.category}
                  </span>
                </Link>

                {/* Content */}
                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <Link to={`/product/${product._id}`}>
                      <h3 className="font-serif text-2xl font-semibold text-[#5A3517] hover:text-[#E98B50] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs sm:text-sm text-[#7A4D27] font-light leading-relaxed mt-2 line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  {/* Actions & Price */}
                  <div className="pt-4 border-t border-[#DCC8A9]/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-serif text-xl font-bold text-[#5A3517] block">
                          {formattedPrice(currentPrice)}
                        </span>
                        {product.discountPrice > 0 && product.discountPrice < product.price && (
                          <span className="text-xs text-[#7A4D27] line-through">
                            {formattedPrice(product.price)}
                          </span>
                        )}
                      </div>

                      <Link
                        to={`/product/${product._id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5A3517] hover:text-[#E98B50] transition-colors pb-0.5 border-b border-[#C5A477]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(product, e)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                          addedId === product._id
                            ? 'bg-emerald-700 text-white'
                            : 'bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517]'
                        }`}
                      >
                        {addedId === product._id ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>

                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-3 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 text-center"
                      >
                        <WhatsApp className="w-4 h-4 text-white" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

