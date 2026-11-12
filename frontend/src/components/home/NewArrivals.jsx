import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../product/ProductCard';
import { ArrowRight, Sparkles } from '../common/Icons';
import api from '../../services/api';
import { FEATURED_CATALOG_PRODUCTS } from '../../data/featuredCatalog';

// Catalog fallback: items marked as new arrivals
const CATALOG_NEW_ARRIVALS = FEATURED_CATALOG_PRODUCTS.filter(p => p.isNewArrival);

export default function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const res = await api.getProducts({ newArrival: 'true', limit: 4 });
        if (res.success && res.products && res.products.length > 0) {
          setProducts(res.products);
        } else {
          setProducts(CATALOG_NEW_ARRIVALS);
        }
      } catch (err) {
        console.warn('Failed to load new arrivals:', err.message);
        setProducts(CATALOG_NEW_ARRIVALS);
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivals();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[#FFF9F1] border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] font-semibold text-[#E98B50] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Freshly Unveiled</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal">
            New Arrivals
          </h2>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto mt-4 mb-3" />
          <p className="text-sm text-[#7A4D27] font-light">
            Be the first to wear our latest artisanal creations, meticulously finished for enduring shine.
          </p>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-[#FAF4ED] rounded-xl border border-[#DCC8A9] p-4 animate-pulse">
                <div className="w-full aspect-square bg-[#F7EBDD] rounded-lg mb-4" />
                <div className="h-4 bg-[#F7EBDD] rounded w-3/4 mb-2" />
                <div className="h-4 bg-[#F7EBDD] rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-sm text-[#7A4D27]">Check back soon for upcoming season arrivals.</p>
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/shop?newArrival=true"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#FAF4ED] hover:bg-[#F3CD97] text-[#5A3517] border border-[#DCC8A9] hover:border-[#C5A477] font-semibold text-xs tracking-[0.2em] uppercase rounded shadow-sm transition-all"
          >
            <span>DISCOVER ALL NEW ARRIVALS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

