import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Upload,
  Search,
  CheckCircle,
  AlertCircle,
  X,
  Sparkles
} from '../../components/common/Icons';
import api from '../../services/api';
import {
  resolveImageUrl,
  handleImageError,
  compressImageFile,
  DEFAULT_JEWELRY_IMAGE
} from '../../utils/imageUtils';

const categories = [
  'Rings',
  'Earrings',
  'Necklaces',
  'Bracelets',
  'Anklets',
  'Bridal Collection',
  'Perfumes',
  'More Accessories'
];

export default function SellerProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Modal State for Add / Edit
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Rings',
    price: '',
    discountPrice: '',
    stock: '',
    materials: '18K Gold Plated Stainless Steel',
    sizes: 'Standard',
    imageUrl: '',
    isFeatured: false,
    isNewArrival: false,
    isBridal: false,
    status: 'published'
  });

  const [uploadingImage, setUploadingImage] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.getSellerProducts({
        search,
        category: selectedCategory,
        status: selectedStatus
      });
      if (res.success && res.products) {
        setProducts(res.products);
      }
    } catch (err) {
      console.warn('Error loading seller products:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search, selectedCategory, selectedStatus]);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      category: 'Rings',
      price: '',
      discountPrice: '',
      stock: '10',
      materials: '18K Gold Plated Stainless Steel, Hypoallergenic',
      sizes: 'Standard, Size 6, Size 7, Size 8',
      imageUrl: '',
      isFeatured: false,
      isNewArrival: true,
      isBridal: false,
      status: 'published'
    });
    setFormError(null);
    setFormSuccess(null);
    setModalOpen(true);
  };

  const openEditModal = (prod) => {
    setEditingProduct(prod);
    setFormData({
      name: prod.name,
      description: prod.description,
      category: prod.category,
      price: prod.price,
      discountPrice: prod.discountPrice || '',
      stock: prod.stock,
      materials: prod.materials?.join(', ') || '',
      sizes: prod.sizes?.join(', ') || '',
      imageUrl: prod.images?.[0]?.url || '',
      isFeatured: prod.isFeatured || false,
      isNewArrival: prod.isNewArrival || false,
      isBridal: prod.isBridal || false,
      status: prod.status || 'published'
    });
    setFormError(null);
    setFormSuccess(null);
    setModalOpen(true);
  };

  const handleImageFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setFormError(null);

    try {
      // 1. Immediately compress client-side and set as preview & fallback (works on any host)
      const compressedDataUri = await compressImageFile(file);
      setFormData((prev) => ({ ...prev, imageUrl: compressedDataUri }));

      // 2. Also send to server upload endpoint for Cloudinary / backend storage
      try {
        const data = new FormData();
        data.append('image', file);
        const res = await api.uploadImage(data);
        if (res.success && res.url) {
          setFormData((prev) => ({ ...prev, imageUrl: res.url }));
        }
      } catch (uploadErr) {
        console.warn('Backend upload fell back to embedded client data URI:', uploadErr.message);
        // Compressed data URI is already set, so image is guaranteed to work!
      }
    } catch (err) {
      setFormError('Failed to process image: ' + err.message);
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    const primaryUrl = formData.imageUrl.trim() || DEFAULT_JEWELRY_IMAGE;

    const payload = {
      name: formData.name,
      description: formData.description,
      category: formData.category,
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : 0,
      stock: Number(formData.stock),
      materials: formData.materials.split(',').map((s) => s.trim()).filter(Boolean),
      sizes: formData.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      images: [
        {
          url: resolveImageUrl(primaryUrl),
          alt: formData.name,
          isPrimary: true
        }
      ],
      isFeatured: formData.isFeatured,
      isNewArrival: formData.isNewArrival,
      isBridal: formData.isBridal,
      status: formData.status
    };

    try {
      if (editingProduct) {
        await api.updateProduct(editingProduct._id, payload);
        setFormSuccess('Product updated successfully!');
      } else {
        await api.createProduct(payload);
        setFormSuccess('Product created successfully!');
      }
      setTimeout(() => {
        setModalOpen(false);
        fetchProducts();
      }, 1000);
    } catch (err) {
      setFormError(err.message || 'Operation failed');
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to permanently remove "${name}" from the catalog? This action is destructive and cannot be undone.`)) {
      try {
        await api.deleteProduct(id);
        fetchProducts();
      } catch (err) {
        alert('Failed to delete product: ' + err.message);
      }
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'published' ? 'archived' : 'published';
    try {
      await api.updateProductStatus(id, newStatus);
      fetchProducts();
    } catch (err) {
      alert('Failed to change status: ' + err.message);
    }
  };

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#DCC8A9] gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477]">
              Artisanal Inventory
            </p>
            <h1 className="font-serif text-3xl text-[#5A3517]">
              Product Catalog Management
            </h1>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="px-5 py-2.5 bg-[#5A3517] hover:bg-[#3D230E] text-[#F3CD97] text-xs font-semibold uppercase tracking-wider rounded-lg shadow transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        {/* Product Table */}
        <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] overflow-hidden shadow-sm">
          {loading ? (
            <div className="py-16 text-center text-xs text-[#7A4D27]">
              Loading catalog...
            </div>
          ) : products.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#DCC8A9] text-[#7A4D27] uppercase tracking-wider bg-[#FAF4ED]">
                    <th className="py-3 px-4 font-semibold">Image</th>
                    <th className="py-3 px-4 font-semibold">Name &amp; SKU</th>
                    <th className="py-3 px-4 font-semibold">Category</th>
                    <th className="py-3 px-4 font-semibold">Price (₦)</th>
                    <th className="py-3 px-4 font-semibold">Stock</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCC8A9]/50">
                  {products.map((p) => (
                    <tr key={p._id} className="hover:bg-[#FAF4ED]/50 transition-colors">
                      <td className="py-3 px-4">
                        <img
                          src={resolveImageUrl(p.images?.[0]?.url)}
                          alt={p.name}
                          onError={handleImageError}
                          className="w-12 h-12 rounded object-cover border border-[#DCC8A9]"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-serif font-semibold text-sm text-[#5A3517]">{p.name}</p>
                        <p className="text-[10px] text-[#7A4D27] font-mono">{p.sku}</p>
                      </td>
                      <td className="py-3 px-4 text-[#7A4D27]">
                        {p.category}
                      </td>
                      <td className="py-3 px-4 font-bold text-[#5A3517]">
                        {formattedPrice(p.price)}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`font-semibold ${
                            p.stock <= 5 ? 'text-red-700' : 'text-emerald-700'
                          }`}
                        >
                          {p.stock} units
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(p._id, p.status)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            p.status === 'published'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-gray-200 text-gray-700'
                          }`}
                          title="Click to toggle publish/archive status"
                        >
                          {p.status}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="p-1.5 text-[#5A3517] hover:bg-[#F3CD97] rounded transition-colors"
                          title="Edit Product"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p._id, p.name)}
                          className="p-1.5 text-red-700 hover:bg-red-100 rounded transition-colors"
                          title="Permanently Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center text-xs text-[#7A4D27]">
              No products found matching filters.
            </div>
          )}
        </div>

        {/* MODAL: ADD / EDIT PRODUCT */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-[#FFF9F1] rounded-2xl border-2 border-[#C5A477] p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#DCC8A9] pb-4">
                <h3 className="font-serif text-2xl font-bold text-[#5A3517]">
                  {editingProduct ? 'Edit Jewelry Piece' : 'Add New Masterpiece'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-1 text-[#5A3517] hover:text-[#E98B50]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {formError && (
                <div className="p-3 bg-red-100 border border-red-300 text-red-800 text-xs rounded-lg">
                  {formError}
                </div>
              )}
              {formSuccess && (
                <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs rounded-lg">
                  {formSuccess}
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">Price (₦) *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">Discount Price (₦)</label>
                    <input
                      type="number"
                      min={0}
                      placeholder="0 if none"
                      value={formData.discountPrice}
                      onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">Stock Quantity *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">Description *</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">
                      Materials (comma separated)
                    </label>
                    <input
                      type="text"
                      value={formData.materials}
                      onChange={(e) => setFormData({ ...formData, materials: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">
                      Sizes / Contours (comma separated)
                    </label>
                    <input
                      type="text"
                      value={formData.sizes}
                      onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Image Upload or URL */}
                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">
                    Product Image (Upload Photo or Paste URL) *
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Upload photo or paste https://..."
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="flex-1 p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
                    />
                    <label className="px-4 py-2.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] rounded-lg font-semibold cursor-pointer flex items-center gap-1.5 shrink-0 transition-colors">
                      <Upload className="w-4 h-4" />
                      <span>{uploadingImage ? 'Processing...' : 'Upload Photo'}</span>
                      <input
                        type="file"
                        accept="image/*,.jpeg,.jpg,.png,.webp,.gif,.avif,.heic,.heif,.svg,.bmp,.tiff,.tif,.jfif"
                        onChange={handleImageFileChange}
                        disabled={uploadingImage}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Image Preview Box */}
                  {formData.imageUrl ? (
                    <div className="mt-3 p-3 bg-[#FAF4ED] rounded-xl border border-[#DCC8A9] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveImageUrl(formData.imageUrl)}
                          alt="Product Preview"
                          onError={handleImageError}
                          className="w-16 h-16 rounded-lg object-cover border border-[#C5A477] shadow-sm bg-white"
                        />
                        <div>
                          <p className="text-xs font-semibold text-[#5A3517]">Image Loaded &amp; Ready</p>
                          <p className="text-[10px] text-[#7A4D27]">
                            {formData.imageUrl.startsWith('data:')
                              ? 'Embedded high-res photo (saved securely in database)'
                              : 'Linked image URL'}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, imageUrl: '' }))}
                        className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded text-xs font-medium"
                        title="Remove image"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <p className="mt-1 text-[11px] text-[#7A4D27]">
                      Tip: Click "Upload Photo" to choose an image from your device, or paste any image link.
                    </p>
                  )}
                </div>

                {/* Flags */}
                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    />
                    <span>Featured Piece</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isNewArrival}
                      onChange={(e) => setFormData({ ...formData, isNewArrival: e.target.checked })}
                    />
                    <span>New Arrival</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isBridal}
                      onChange={(e) => setFormData({ ...formData, isBridal: e.target.checked })}
                    />
                    <span>Bridal Collection</span>
                  </label>
                </div>

                <div className="pt-4 border-t border-[#DCC8A9] flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#5A3517] hover:bg-[#3D230E] text-[#F3CD97] rounded-lg font-semibold uppercase tracking-wider shadow"
                  >
                    Save Masterpiece
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

