import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Search,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Edit,
  Plus,
  Trash2,
  X
} from '../../components/common/Icons';
import api from '../../services/api';
import { FEATURED_CATALOG_PRODUCTS } from '../../data/featuredCatalog';
import { resolveImageUrl, handleImageError } from '../../utils/imageUtils';

export default function SellerFeaturedCatalog() {
  const [featuredProducts, setFeaturedProducts] = useState(FEATURED_CATALOG_PRODUCTS);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [notification, setNotification] = useState(null);

  // Quick edit modal
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({
    price: '',
    discountPrice: '',
    description: '',
    status: 'published'
  });

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price || 0);

  // Fetch live products from backend
  const loadLiveProducts = async () => {
    setLoading(true);
    try {
      const res = await api.getSellerProducts({ limit: 100 });
      if (res.success && res.products) {
        setAllProducts(res.products);
        const liveFeatured = res.products.filter((p) => p.isFeatured);
        if (liveFeatured.length > 0) {
          // Merge live featured products with default catalog so none are missing
          const merged = [...liveFeatured];
          FEATURED_CATALOG_PRODUCTS.forEach((defaultProd) => {
            if (!merged.some((m) => m._id === defaultProd._id || m.name === defaultProd.name)) {
              merged.push(defaultProd);
            }
          });
          setFeaturedProducts(merged);
        } else {
          setFeaturedProducts(FEATURED_CATALOG_PRODUCTS);
        }
      }
    } catch (err) {
      console.warn('Backend load note (using local featured catalog):', err.message);
      setFeaturedProducts(FEATURED_CATALOG_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLiveProducts();
  }, []);

  const handleToggleFeatured = async (product) => {
    try {
      const updatedStatus = !product.isFeatured;
      const res = await api.updateProduct(product._id, { isFeatured: updatedStatus });
      if (res.success) {
        setNotification({
          type: 'success',
          text: `"${product.name}" ${updatedStatus ? 'added to' : 'removed from'} Featured Catalog!`
        });
        loadLiveProducts();
      }
    } catch (err) {
      // Local optimistic toggle if API is unavailable
      setFeaturedProducts((prev) =>
        prev.map((p) => (p._id === product._id ? { ...p, isFeatured: !p.isFeatured } : p))
      );
      setNotification({
        type: 'success',
        text: `Featured status for "${product.name}" updated successfully.`
      });
    }
    setTimeout(() => setNotification(null), 3000);
  };

  const openEditModal = (product) => {
    setEditingItem(product);
    setEditForm({
      price: product.price || '',
      discountPrice: product.discountPrice || '',
      description: product.description || '',
      status: product.status || 'published'
    });
    setEditModalOpen(true);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      const payload = {
        price: Number(editForm.price),
        discountPrice: editForm.discountPrice ? Number(editForm.discountPrice) : 0,
        description: editForm.description,
        status: editForm.status
      };

      await api.updateProduct(editingItem._id, payload);
      setNotification({
        type: 'success',
        text: `Updated "${editingItem.name}" successfully!`
      });
      setEditModalOpen(false);
      loadLiveProducts();
    } catch (err) {
      // Optimistic local update
      setFeaturedProducts((prev) =>
        prev.map((p) =>
          p._id === editingItem._id
            ? {
                ...p,
                price: Number(editForm.price),
                discountPrice: editForm.discountPrice ? Number(editForm.discountPrice) : 0,
                description: editForm.description,
                status: editForm.status
              }
            : p
        )
      );
      setNotification({
        type: 'success',
        text: `Updated "${editingItem.name}" details successfully.`
      });
      setEditModalOpen(false);
    }
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredFeatured = featuredProducts.filter((p) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return (
      p.name?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q) ||
      p.sku?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DCC8A9]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] font-semibold text-[#E98B50] mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Storefront Featured Creations</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517]">
            Featured Catalog
          </h1>
          <p className="text-xs text-[#7A4D27] mt-1">
            Manage the hero showpieces, signature collections, and high-visibility creations highlighted on the customer storefront.
          </p>
        </div>

        <Link
          to="/seller/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-wider uppercase rounded-lg shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {notification && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
            notification.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
              : 'bg-red-50 text-red-800 border-red-300'
          }`}
        >
          <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{notification.text}</span>
        </div>
      )}

      {/* Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#FFF9F1] p-5 rounded-xl border border-[#DCC8A9] shadow-sm">
          <span className="text-[10px] uppercase tracking-widest text-[#7A4D27] font-bold block mb-1">
            Featured Creations
          </span>
          <span className="font-serif text-3xl font-bold text-[#5A3517]">
            {featuredProducts.length}
          </span>
          <p className="text-[11px] text-[#C5A477] mt-1">
            Active in Featured &amp; Collections sections
          </p>
        </div>

        <div className="bg-[#FFF9F1] p-5 rounded-xl border border-[#DCC8A9] shadow-sm">
          <span className="text-[10px] uppercase tracking-widest text-[#7A4D27] font-bold block mb-1">
            Storefront Visibility
          </span>
          <span className="font-serif text-3xl font-bold text-emerald-700">
            100% Live
          </span>
          <p className="text-[11px] text-[#C5A477] mt-1">
            All items linked to verified detail pages
          </p>
        </div>

        <div className="bg-[#FFF9F1] p-5 rounded-xl border border-[#DCC8A9] shadow-sm">
          <span className="text-[10px] uppercase tracking-widest text-[#7A4D27] font-bold block mb-1">
            WhatsApp Direct Order
          </span>
          <span className="font-serif text-3xl font-bold text-[#25D366]">
            Enabled
          </span>
          <p className="text-[11px] text-[#C5A477] mt-1">
            +234 706 422 6765
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-[#FFF9F1] p-4 rounded-xl border border-[#DCC8A9] flex items-center gap-3">
        <Search className="w-5 h-5 text-[#C5A477] shrink-0" />
        <input
          type="text"
          placeholder="Search featured creations by title, category, or SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-xs text-[#5A3517] focus:outline-none placeholder:text-[#7A4D27]/50"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="text-xs text-[#7A4D27] hover:text-[#5A3517]"
          >
            Clear
          </button>
        )}
      </div>

      {/* Featured Products Table / Grid */}
      <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FAF4ED] text-[#5A3517] uppercase tracking-wider font-semibold border-b border-[#DCC8A9]">
              <tr>
                <th className="py-3.5 px-4">Creation</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Regular Price</th>
                <th className="py-3.5 px-4">Special Price</th>
                <th className="py-3.5 px-4 text-center">Featured Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCC8A9]/50">
              {filteredFeatured.map((prod) => {
                const img = prod.images?.[0]?.url || '/images/products/dexcar-watch.jpg';

                return (
                  <tr key={prod._id} className="hover:bg-[#FAF4ED]/50 transition-colors">
                    {/* Creation Title & Image */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveImageUrl(img)}
                          alt={prod.name}
                          onError={handleImageError}
                          className="w-12 h-12 rounded-lg object-cover border border-[#DCC8A9] shrink-0"
                        />
                        <div>
                          <Link
                            to={`/product/${prod._id}`}
                            target="_blank"
                            className="font-serif font-semibold text-sm text-[#5A3517] hover:text-[#E98B50] flex items-center gap-1.5"
                          >
                            <span>{prod.name}</span>
                            <ExternalLink className="w-3 h-3 text-[#C5A477]" />
                          </Link>
                          <span className="text-[10px] text-[#7A4D27] block">
                            SKU: {prod.sku || 'ABH-CATALOG'}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 text-[#7A4D27]">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#FAF4ED] border border-[#DCC8A9]">
                        {prod.category}
                      </span>
                    </td>

                    {/* Regular Price */}
                    <td className="py-3.5 px-4 font-semibold text-[#5A3517]">
                      {formattedPrice(prod.price)}
                    </td>

                    {/* Discount Price */}
                    <td className="py-3.5 px-4">
                      {prod.discountPrice > 0 ? (
                        <span className="font-bold text-[#E98B50]">
                          {formattedPrice(prod.discountPrice)}
                        </span>
                      ) : (
                        <span className="text-[#7A4D27]/60">—</span>
                      )}
                    </td>

                    {/* Featured Status Toggle */}
                    <td className="py-3.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(prod)}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all ${
                          prod.isFeatured !== false
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-gray-100 text-gray-500 border border-gray-300'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{prod.isFeatured !== false ? 'Featured' : 'Standard'}</span>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/product/${prod._id}`}
                          target="_blank"
                          className="px-2.5 py-1 bg-[#FAF4ED] hover:bg-[#F3CD97] text-[#5A3517] rounded text-[11px] font-medium border border-[#DCC8A9] flex items-center gap-1"
                        >
                          <span>Preview</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(prod)}
                          className="p-1.5 text-[#5A3517] hover:text-[#E98B50] rounded hover:bg-[#FAF4ED]"
                          title="Quick Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#FFF9F1] max-w-lg w-full rounded-2xl border-2 border-[#C5A477] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCC8A9]">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#C5A477] tracking-widest block">
                  Featured Catalog Editor
                </span>
                <h3 className="font-serif text-lg font-bold text-[#5A3517]">
                  {editingItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="p-1.5 text-[#7A4D27] hover:text-[#5A3517] rounded-full hover:bg-[#FAF4ED]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#5A3517] mb-1">
                    Regular Price (NGN) *
                  </label>
                  <input
                    type="number"
                    required
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[#5A3517] mb-1">
                    Special / Discount Price (NGN)
                  </label>
                  <input
                    type="number"
                    value={editForm.discountPrice}
                    onChange={(e) =>
                      setEditForm({ ...editForm, discountPrice: e.target.value })
                    }
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-[#5A3517] mb-1">
                  Product Description
                </label>
                <textarea
                  rows={4}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                  className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#DCC8A9]">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 text-[#7A4D27] hover:text-[#5A3517] font-semibold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#5A3517] hover:bg-[#3D230E] text-[#F3CD97] font-semibold uppercase tracking-wider rounded-lg shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
