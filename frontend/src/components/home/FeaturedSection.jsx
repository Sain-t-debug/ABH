import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../product/ProductCard';
import { ArrowRight, Sparkles } from '../common/Icons';
import api from '../../services/api';

const DEFAULT_FEATURED_PRODUCTS = [
  {
    _id: '6af5d0d492b2657287d867e6',
    name: 'Dexcar Datejust Automatic Swiss Watch',
    category: 'More Accessories',
    price: 48500,
    discountPrice: 42000,
    stock: 5,
    materials: ['Swiss Automatic Movement', 'Two-Tone Stainless Steel & Gold Jubilee Bracelet', 'Pink Mother-of-Pearl Dial', 'Ruby Baguettes & Diamonds'],
    sizes: ['Standard 36mm'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: false,
    images: [{ url: '/images/products/dexcar-watch.jpg', alt: 'Dexcar Datejust Automatic Swiss Watch' }]
  },
  {
    _id: '6af5d0d492b2657287d867e8',
    name: 'Everyday Minimalist Gold Suite',
    category: 'Necklaces',
    price: 54000,
    discountPrice: 48000,
    stock: 12,
    materials: ['Polished Gold Plating', '316L Stainless Steel', 'Hypoallergenic'],
    sizes: ['Complete 5-Piece Suite'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: false,
    images: [{ url: '/images/products/gold-jewelry-collection.jpg', alt: 'Everyday Minimalist Gold Suite' }]
  },
  {
    _id: '6af5d0d492b2657287d867ea',
    name: 'Bridal Marquise Crystal Comb & Pearl Suite',
    category: 'Bridal Collection',
    price: 65000,
    discountPrice: 58000,
    stock: 6,
    materials: ['Marquise Cut Crystals', 'Cultured Freshwater Pearls', 'Gold Plated Wire & Bangle'],
    sizes: ['Full Bridal Set'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: true,
    images: [{ url: '/images/products/bridal-comb-pearl-suite.jpg', alt: 'Bridal Marquise Crystal Comb & Pearl Suite' }]
  },
  {
    _id: '6af5d0d492b2657287d867ec',
    name: 'Spiral Pavé Crystal Pendant Necklace',
    category: 'Necklaces',
    price: 28500,
    discountPrice: 25000,
    stock: 15,
    materials: ['Yellow Gold Plating', 'Micro-Pavé Cubic Zirconia Crystals', 'Textured Bow Gift Box'],
    sizes: ['45cm Adjustable Chain'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: false,
    images: [{ url: '/images/products/spiral-pendant-necklace.jpg', alt: 'Spiral Pavé Crystal Pendant in Gift Box' }]
  },
  {
    _id: '6af5d0d492b2657287d867ee',
    name: 'Mutheer by Arabiyat Prestige (100ml EDP)',
    category: 'Perfumes',
    price: 38000,
    discountPrice: 34500,
    stock: 10,
    materials: ['100ml Eau de Parfum', 'Pear & Citrus Top', 'Amber, Toffee Caramel & Vanilla Base'],
    sizes: ['100ml'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: false,
    images: [{ url: '/images/products/mutheer-perfume.jpg', alt: 'Mutheer by Arabiyat Prestige Eau de Parfum' }]
  },
  {
    _id: '6af5d0d492b2657287d867f0',
    name: 'Opulent Oud by Lattafa (100ml EDP)',
    category: 'Perfumes',
    price: 36000,
    discountPrice: 32000,
    stock: 14,
    materials: ['100ml Eau de Parfum', 'Cambodian Dark Oud', 'Amber & Oriental Warm Spices'],
    sizes: ['100ml'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: false,
    images: [{ url: '/images/products/opulent-oud-perfume.jpg', alt: 'Opulent Oud by Lattafa Eau de Parfum' }]
  },
  {
    _id: '6af5d0d492b2657287d867f2',
    name: 'Ishq Al Shuyukh Silver by Lattafa Pride',
    category: 'Perfumes',
    price: 42000,
    discountPrice: 38000,
    stock: 8,
    materials: ['100ml Eau de Parfum Pride Edition', 'Fresh Bergamot & Black Pepper', 'Cedarwood & Amberwood with Sculpted Dagger Bottle'],
    sizes: ['100ml'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: false,
    images: [{ url: '/images/products/ishq-al-shuyukh-silver.jpg', alt: 'Ishq Al Shuyukh Silver by Lattafa Pride' }]
  }
];

export default function FeaturedSection() {
  const [products, setProducts] = useState(DEFAULT_FEATURED_PRODUCTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.getProducts({ featured: 'true', limit: 8 });
        if (res.success && res.products && res.products.length > 0) {
          setProducts(res.products);
        } else {
          setProducts(DEFAULT_FEATURED_PRODUCTS);
        }
      } catch (err) {
        console.warn('Failed to load featured products:', err.message);
        setProducts(DEFAULT_FEATURED_PRODUCTS);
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

