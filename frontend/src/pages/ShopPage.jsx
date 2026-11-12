import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { Search, Filter, X, ChevronDown, Sparkles } from '../components/common/Icons';
import api from '../services/api';

const categories = [
  'All',
  'Rings',
  'Earrings',
  'Necklaces',
  'Bracelets',
  'Anklets',
  'Bridal Collection',
  'Perfumes',
  'More Accessories'
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter state
  const selectedCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';
  const sortOption = searchParams.get('sort') || 'newest';
  const inStockOnly = searchParams.get('inStock') === 'true';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const isFeatured = searchParams.get('featured') === 'true';
  const isNewArrival = searchParams.get('newArrival') === 'true';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedCategory && selectedCategory !== 'All') params.category = selectedCategory;
        if (searchQuery) params.search = searchQuery;
        if (sortOption) params.sort = sortOption;
        if (inStockOnly) params.inStock = 'true';
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;
        if (isFeatured) params.featured = 'true';
        if (isNewArrival) params.newArrival = 'true';

        const res = await api.getProducts(params);
        if (res.success && res.products) {
          setProducts(res.products);
        }
      } catch (err) {
        console.warn('Error fetching products:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === null || value === '' || value === 'All' || value === false) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-8 sm:py-12 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Header */}
        <div className="mb-8 text-center sm:text-left">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C5A477] font-semibold mb-1">
            Boutique Catalog
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal">
            {selectedCategory === 'All' ? 'Complete Collection' : selectedCategory}
          </h1>
          <p className="text-sm text-[#7A4D27] mt-1 font-light">
            Timeless luxury jewelry, authentic Swiss watches, and Arabian prestige fragrances
          </p>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-4 mb-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Mobile Filter Toggle */}
          <button
            type="button"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#F7EBDD] text-[#5A3517] font-semibold text-xs tracking-wider uppercase rounded"
          >
            <Filter className="w-4 h-4 text-[#C5A477]" />
            <span>Filter Catalog</span>
          </button>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by piece or stone..."
              value={searchQuery}
              onChange={(e) => updateParam('search', e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-xs text-[#5A3517] placeholder-[#7A4D27]/50 focus:outline-none focus:border-[#C5A477]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => updateParam('search', '')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#7A4D27]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Selector */}
          <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-3 text-xs">
            <span className="text-[#7A4D27] font-medium whitespace-nowrap">Sort By:</span>
            <select
              value={sortOption}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="bg-[#FAF4ED] border border-[#DCC8A9] text-[#5A3517] px-3 py-2 rounded-lg font-medium focus:outline-none focus:border-[#C5A477]"
            >
              <option value="newest">Newest Additions</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Patron Rating</option>
            </select>
          </div>
        </div>

        {/* Main Layout: Sidebar Filters + Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block space-y-6">
            <div className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-5 shadow-sm space-y-6">
              {/* Category Filter */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#5A3517] mb-3 pb-2 border-b border-[#DCC8A9]/50">
                  Categories
                </h3>
                <ul className="space-y-1.5 text-xs">
                  {categories.map((cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => updateParam('category', cat)}
                        className={`w-full text-left py-1.5 px-2.5 rounded transition-colors ${
                          selectedCategory === cat
                            ? 'bg-[#F3CD97] text-[#5A3517] font-bold'
                            : 'text-[#7A4D27] hover:bg-[#F7EBDD]/60'
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* In Stock Filter */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#5A3517] mb-3 pb-2 border-b border-[#DCC8A9]/50">
                  Availability
                </h3>
                <label className="flex items-center gap-2.5 text-xs text-[#5A3517] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => updateParam('inStock', e.target.checked)}
                    className="rounded border-[#C5A477] text-[#E98B50] focus:ring-[#C5A477]"
                  />
                  <span>In Stock Only</span>
                </label>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-serif text-base font-semibold text-[#5A3517] mb-3 pb-2 border-b border-[#DCC8A9]/50">
                  Price Range (₦)
                </h3>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => updateParam('minPrice', e.target.value)}
                    className="p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded text-[#5A3517] focus:outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => updateParam('maxPrice', e.target.value)}
                    className="p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded text-[#5A3517] focus:outline-none"
                  />
                </div>
              </div>

              {/* Clear Filters Button */}
              <button
                type="button"
                onClick={clearAllFilters}
                className="w-full py-2 bg-[#FAF4ED] hover:bg-[#F7EBDD] text-[#5A3517] border border-[#DCC8A9] rounded text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex justify-end">
              <div className="w-80 bg-[#FFF9F1] h-full p-6 overflow-y-auto space-y-6">
                <div className="flex items-center justify-between border-b border-[#DCC8A9] pb-4">
                  <span className="font-serif text-lg font-semibold text-[#5A3517]">Filters</span>
                  <button type="button" onClick={() => setMobileFilterOpen(false)}>
                    <X className="w-5 h-5 text-[#5A3517]" />
                  </button>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#C5A477] mb-2">Category</h4>
                  <div className="space-y-1 text-xs">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          updateParam('category', cat);
                          setMobileFilterOpen(false);
                        }}
                        className={`w-full text-left py-2 px-3 rounded ${
                          selectedCategory === cat ? 'bg-[#F3CD97] font-bold' : 'text-[#7A4D27]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DCC8A9]">
                  <button
                    type="button"
                    onClick={() => {
                      clearAllFilters();
                      setMobileFilterOpen(false);
                    }}
                    className="w-full py-2.5 bg-[#5A3517] text-[#FAF4ED] rounded text-xs font-semibold uppercase tracking-wider"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid Column */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-4 animate-pulse">
                    <div className="w-full aspect-square bg-[#F7EBDD] rounded-lg mb-4" />
                    <div className="h-4 bg-[#F7EBDD] rounded w-3/4 mb-2" />
                    <div className="h-4 bg-[#F7EBDD] rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-8">
                <Sparkles className="w-8 h-8 text-[#C5A477] mx-auto mb-3" />
                <h3 className="font-serif text-xl text-[#5A3517] font-medium mb-2">
                  No matching jewelry pieces found
                </h3>
                <p className="text-xs text-[#7A4D27] max-w-md mx-auto mb-6">
                  We could not find any creations matching your selected criteria. Try adjusting your filters or search terms.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-wider uppercase rounded"
                >
                  View All Pieces
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

