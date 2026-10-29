const rawApiUrl = import.meta.env.VITE_API_URL || '';
const API_BASE = rawApiUrl
  ? (rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl.replace(/\/$/, '')}/api`)
  : '/api';

/**
 * Universal fetch wrapper that includes credentials (for HTTP-only cookies)
 * and attaches Authorization header if token exists in localStorage.
 */
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('abh_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  // If payload is FormData, delete Content-Type so browser sets boundary
  if (options.body instanceof FormData) {
    delete headers['Content-Type'];
  }

  const config = {
    ...options,
    headers,
    credentials: 'include' // sends cookies
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.message || `Request failed with status ${response.status}`;
    const error = new Error(errorMsg);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  // Authentication
  register: (userData) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  login: (credentials) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getMe: () => request('/auth/me'),
  logout: () => request('/auth/logout', { method: 'POST' }),
  updateProfile: (data) =>
    request('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
  toggleWishlist: (productId) =>
    request(`/auth/wishlist/${productId}`, { method: 'POST' }),

  // Products (Storefront)
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products${query ? `?${query}` : ''}`);
  },
  getProduct: (idOrSlug) => request(`/products/${idOrSlug}`),
  getCategories: () => request('/products/meta/categories'),

  // Products (Seller Dashboard)
  getSellerProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products/seller/all${query ? `?${query}` : ''}`);
  },
  createProduct: (productData) =>
    request('/products', { method: 'POST', body: JSON.stringify(productData) }),
  updateProduct: (id, productData) =>
    request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(productData) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),
  updateProductStatus: (id, status) =>
    request(`/products/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),

  // Orders (Storefront Customer)
  createOrder: (orderData) =>
    request('/orders', { method: 'POST', body: JSON.stringify(orderData) }),
  getMyOrders: () => request('/orders/my-orders'),
  getOrder: (idOrNumber) => request(`/orders/${idOrNumber}`),

  // Orders (Seller Dashboard)
  getSellerOrders: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/orders/seller/all${query ? `?${query}` : ''}`);
  },
  verifyPayment: (orderId, paymentNotes = '') =>
    request(`/orders/${orderId}/verify-payment`, {
      method: 'PATCH',
      body: JSON.stringify({ paymentNotes })
    }),
  updateFulfillmentStatus: (orderId, fulfillmentStatus, trackingNumber = '') =>
    request(`/orders/${orderId}/fulfillment`, {
      method: 'PATCH',
      body: JSON.stringify({ fulfillmentStatus, trackingNumber })
    }),

  // Reviews
  getFeaturedReviews: () => request('/reviews/featured'),
  createReview: (reviewData) =>
    request('/reviews', { method: 'POST', body: JSON.stringify(reviewData) }),
  getSellerReviews: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/reviews/seller/all${query ? `?${query}` : ''}`);
  },
  updateReviewStatus: (reviewId, status) =>
    request(`/reviews/${reviewId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),

  // Store Settings
  getStoreSettings: () => request('/store/settings'),
  updateStoreSettings: (settings) =>
    request('/store/settings', { method: 'PUT', body: JSON.stringify(settings) }),

  // Image Upload (Seller)
  uploadImage: (formData) =>
    request('/upload', { method: 'POST', body: formData })
};

export default api;

