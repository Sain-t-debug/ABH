import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../product/ProductCard';
import { ArrowRight, Sparkles } from '../common/Icons';
import api from '../../services/api';
import { FEATURED_CATALOG_PRODUCTS } from '../../data/featuredCatalog';

export default function FeaturedSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.getProducts({ featured: 'true', limit: 12 });
        if (res.success && res.products && res.products.length > 0) {
          setProducts(res.products);
        } else {
          setProducts(FEATURED_CATALOG_PRODUCTS);
        }
      } catch (err) {
        console.warn('Failed to load featured products:', err.message);
        setProducts(FEATURED_CATALOG_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[#FAF4ED] border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 text-center sm:text-left gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Selection</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal">
              Featured Creations
            </h2>
          </div>

          <Link
            to="/shop?featured=true"
            className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5A3517] hover:text-[#E98B50] inline-flex items-center gap-1.5 group transition-colors pb-1 border-b border-[#C5A477]"
          >
            <span>View All Featured</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-4 animate-pulse">
                <div className="w-full aspect-square bg-[#F7EBDD] rounded-lg mb-4" />
                <div className="h-4 bg-[#F7EBDD] rounded w-3/4 mb-2" />
                <div className="h-4 bg-[#F7EBDD] rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-[#FFF9F1] rounded-xl border border-[#DCC8A9]">
            <p className="text-sm text-[#7A4D27]">No featured products available at this moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}

