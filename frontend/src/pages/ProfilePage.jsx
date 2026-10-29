import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  User,
  PackageCheck,
  Heart,
  ShieldCheck,
  CheckCircle,
  Copy,
  AlertCircle,
  LogOut,
  ExternalLink
} from '../components/common/Icons';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function ProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'orders';

  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Profile edit form state
  const [profileData, setProfileData] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: ''
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/profile');
      return;
    }

    if (user) {
      setProfileData({
        name: user.name || '',
        phone: user.phone || '',
        street: user.shippingAddress?.street || '',
        city: user.shippingAddress?.city || '',
        state: user.shippingAddress?.state || 'Lagos'
      });
    }
  }, [user, isAuthenticated, navigate]);

  useEffect(() => {
    if (activeTab === 'orders' && isAuthenticated) {
      const fetchOrders = async () => {
        setLoadingOrders(true);
        try {
          const res = await api.getMyOrders();
          if (res.success && res.orders) {
            setOrders(res.orders);
          }
        } catch (err) {
          console.warn('Failed to load orders:', err.message);
        } finally {
          setLoadingOrders(false);
        }
      };

      fetchOrders();
    }
  }, [activeTab, isAuthenticated]);

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileSuccess(false);

    try {
      const res = await updateProfile({
        name: profileData.name,
        phone: profileData.phone,
        shippingAddress: {
          street: profileData.street,
          city: profileData.city,
          state: profileData.state,
          country: 'Nigeria'
        }
      });

      if (res?.success) {
        setProfileSuccess(true);
        setTimeout(() => setProfileSuccess(false), 3000);
      }
    } catch (err) {
      console.warn('Update profile error:', err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-10 sm:py-16 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-8 mb-8 shadow-lux flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#F7EBDD] border border-[#C5A477] flex items-center justify-center text-[#5A3517] font-serif text-2xl font-bold shadow-inner">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl text-[#5A3517] font-bold">
                  {user?.name}
                </h1>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  user?.role === 'seller' ? 'bg-[#5A3517] text-[#F3CD97]' : 'bg-[#FAF4ED] text-[#7A4D27] border border-[#DCC8A9]'
                }`}>
                  {user?.role === 'seller' ? 'Authorized Seller' : 'Customer Account'}
                </span>
              </div>
              <p className="text-xs text-[#7A4D27] mt-0.5">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user?.role === 'seller' && (
              <Link
                to="/seller"
                className="px-4 py-2 bg-[#5A3517] hover:bg-[#3D230E] text-[#F3CD97] text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                Go to Seller Dashboard
              </Link>
            )}
            <button
              type="button"
              onClick={logout}
              className="px-4 py-2 bg-[#FAF4ED] hover:bg-red-50 text-red-700 border border-[#DCC8A9] text-xs font-semibold uppercase tracking-wider rounded transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#DCC8A9]/80 mb-8 space-x-4 sm:space-x-8 text-xs font-semibold uppercase tracking-widest">
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'orders' })}
            className={`pb-3 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'border-[#C5A477] text-[#5A3517] font-bold'
                : 'border-transparent text-[#7A4D27] hover:text-[#5A3517]'
            }`}
          >
            <PackageCheck className="w-4 h-4" />
            <span>Order History</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'profile' })}
            className={`pb-3 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'profile'
                ? 'border-[#C5A477] text-[#5A3517] font-bold'
                : 'border-transparent text-[#7A4D27] hover:text-[#5A3517]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile &amp; Delivery Address</span>
          </button>

          <Link
            to="/wishlist"
            className="pb-3 border-b-2 border-transparent text-[#7A4D27] hover:text-[#5A3517] transition-all flex items-center gap-2"
          >
            <Heart className="w-4 h-4" />
            <span>Wishlist</span>
          </Link>
        </div>

        {/* TAB 1: ORDER HISTORY */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {loadingOrders ? (
              <div className="text-center py-16 bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9]">
                <p className="text-xs text-[#7A4D27]">Retrieving your order records...</p>
              </div>
            ) : orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord._id}
                    className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-serif font-bold text-base text-[#5A3517]">
                          {ord.orderNumber}
                        </span>
                        {/* Payment Status Badge */}
                        <span
                          className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                            ord.paymentStatus === 'verified'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}
                        >
                          {ord.paymentStatus === 'verified'
                            ? 'Payment Verified'
                            : 'Pending Offline Payment'}
                        </span>

                        {/* Fulfillment Status Badge */}
                        <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded bg-[#F7EBDD] text-[#7A4D27]">
                          {ord.fulfillmentStatus}
                        </span>
                      </div>

                      <p className="text-xs text-[#7A4D27]">
                        Placed on {new Date(ord.createdAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })} &bull; {ord.items?.length} {ord.items?.length === 1 ? 'item' : 'items'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-[#DCC8A9]/50">
                      <div className="text-right">
                        <span className="font-serif text-lg font-bold text-[#5A3517]">
                          {formattedPrice(ord.total)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedOrder(ord)}
                        className="px-4 py-2 bg-[#FAF4ED] hover:bg-[#F3CD97] text-[#5A3517] border border-[#DCC8A9] text-xs font-semibold uppercase tracking-wider rounded transition-colors"
                      >
                        View Receipt &amp; Bank Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9]">
                <PackageCheck className="w-10 h-10 text-[#C5A477] mx-auto mb-3" />
                <h3 className="font-serif text-lg text-[#5A3517] mb-1">
                  No Orders Placed Yet
                </h3>
                <p className="text-xs text-[#7A4D27] mb-6">
                  When you purchase jewelry via offline bank transfer, your orders and confirmation receipts will appear here.
                </p>
                <Link
                  to="/shop"
                  className="px-6 py-2.5 bg-[#F3CD97] text-[#5A3517] text-xs font-semibold uppercase tracking-wider rounded"
                >
                  Start Shopping
                </Link>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROFILE & DELIVERY ADDRESS */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-xl text-[#5A3517] mb-6 pb-2 border-b border-[#DCC8A9]">
              Personal Information &amp; Delivery Details
            </h2>

            {profileSuccess && (
              <div className="mb-4 p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-medium rounded-lg">
                Profile updated successfully!
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={profileData.name}
                  onChange={(e) =>
                    setProfileData({ ...profileData, name: e.target.value })
                  }
                  className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>

              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  Email Address (Read-only)
                </label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full p-2.5 bg-gray-100 border border-[#DCC8A9] rounded-lg text-gray-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  Phone Number (for Courier Delivery)
                </label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) =>
                    setProfileData({ ...profileData, phone: e.target.value })
                  }
                  className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>

              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  value={profileData.street}
                  onChange={(e) =>
                    setProfileData({ ...profileData, street: e.target.value })
                  }
                  className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={profileData.city}
                    onChange={(e) =>
                      setProfileData({ ...profileData, city: e.target.value })
                    }
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={profileData.state}
                    onChange={(e) =>
                      setProfileData({ ...profileData, state: e.target.value })
                    }
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="px-6 py-2.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold uppercase tracking-wider rounded-lg transition-colors"
              >
                {savingProfile ? 'Saving Changes...' : 'Save Profile Details'}
              </button>
            </form>
          </div>
        )}

        {/* ORDER DETAILS MODAL */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-[#FFF9F1] rounded-2xl border-2 border-[#C5A477] p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#DCC8A9] pb-4">
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#C5A477] tracking-widest">
                    Order Reference
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-[#5A3517]">
                    {selectedOrder.orderNumber}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="p-1.5 text-[#5A3517] hover:text-[#E98B50] font-bold text-lg"
                >
                  &times;
                </button>
              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span
                  className={`px-3 py-1 rounded font-bold uppercase tracking-wider ${
                    selectedOrder.paymentStatus === 'verified'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  Payment: {selectedOrder.paymentStatus}
                </span>

                <span className="px-3 py-1 rounded font-semibold uppercase tracking-wider bg-[#F7EBDD] text-[#5A3517]">
                  Fulfillment: {selectedOrder.fulfillmentStatus}
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase font-bold text-[#7A4D27] tracking-wider">
                  Items In This Order:
                </h4>
                {selectedOrder.items?.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs p-2 bg-[#FAF4ED] rounded border border-[#DCC8A9]"
                  >
                    <div>
                      <p className="font-semibold text-[#5A3517]">{item.name}</p>
                      <p className="text-[11px] text-[#7A4D27]">
                        Size: {item.size} &bull; Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-[#5A3517]">
                      {formattedPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Offline Payment Box */}
              <div className="p-4 bg-[#5A3517] text-[#FAF4ED] rounded-xl text-xs space-y-2">
                <p className="font-bold text-[#F3CD97] text-sm">
                  Offline Bank Transfer Account:
                </p>
                <p>
                  <strong>Bank:</strong> {selectedOrder.offlinePaymentDetails?.bankName}
                </p>
                <p>
                  <strong>Account Number:</strong> {selectedOrder.offlinePaymentDetails?.accountNumber}
                </p>
                <p>
                  <strong>Account Name:</strong> {selectedOrder.offlinePaymentDetails?.accountName}
                </p>
                <p className="text-[11px] text-[#F7EBDD]/80 pt-1">
                  {selectedOrder.offlinePaymentDetails?.instructions}
                </p>
              </div>

              <div className="flex justify-between items-center text-sm font-bold border-t border-[#DCC8A9] pt-4">
                <span>Total Amount:</span>
                <span className="font-serif text-xl text-[#5A3517]">
                  {formattedPrice(selectedOrder.total)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-full py-2.5 bg-[#F3CD97] text-[#5A3517] font-semibold uppercase tracking-wider rounded text-xs"
              >
                Close Receipt
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

