import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle,
  Copy,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  AlertCircle
} from '../components/common/Icons';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { resolveImageUrl, handleImageError } from '../utils/imageUtils';

export default function CheckoutPage() {
  const { cartItems, subtotal, shippingFee, total, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Delivery form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: 'Lagos',
    notes: ''
  });

  // Pre-fill user data if logged in
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        street: user.shippingAddress?.street || '',
        city: user.shippingAddress?.city || '',
        state: user.shippingAddress?.state || 'Lagos'
      }));
    }
  }, [user]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'account') {
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } else {
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError(null);

    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your shopping bag is empty.');
      return;
    }

    setLoading(true);
    try {
      // Backend validates product prices and stocks directly from database
      const payload = {
        items: cartItems.map((item) => ({
          productId: item.product._id,
          quantity: item.quantity,
          size: item.size
        })),
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          notes: formData.notes
        }
      };

      const res = await api.createOrder(payload);

      if (res.success && res.order) {
        setPlacedOrder(res.order);
        clearCart(); // Clear cart state
      }
    } catch (err) {
      setError(err.message || 'Failed to place order. Please verify your details.');
    } finally {
      setLoading(false);
    }
  };

  // SUCCESS VIEW: Render Offline Bank Transfer Instructions
  if (placedOrder) {
    const offline = placedOrder.offlinePaymentDetails;
    return (
      <div className="min-h-screen bg-[#FAF4ED] py-12 sm:py-20 border-b border-[#DCC8A9]/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFF9F1] rounded-2xl border-2 border-[#C5A477] p-6 sm:p-10 shadow-2xl space-y-8 animate-fadeIn">
            {/* Header Badge */}
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-[#F7EBDD] text-[#C5A477] rounded-full flex items-center justify-center mx-auto border border-[#C5A477]">
                <CheckCircle className="w-9 h-9" />
              </div>
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-[#E98B50]">
                Order Created &bull; Pending Offline Payment
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517]">
                Thank You, {placedOrder.shippingAddress?.fullName}
              </h1>
              <p className="text-xs text-[#7A4D27] max-w-md mx-auto">
                Your order is reserved in our boutique catalog. Please make your offline bank transfer using the instructions below.
              </p>
            </div>

            {/* Order Reference Box */}
            <div className="bg-[#FAF4ED] p-5 rounded-xl border border-[#DCC8A9] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#7A4D27] block">
                  Your Order Reference / Payment Memo
                </span>
                <span className="font-serif text-2xl font-bold text-[#5A3517] tracking-wider">
                  {placedOrder.orderNumber}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(placedOrder.orderNumber, 'ref')}
                className="px-4 py-2 bg-[#FFF9F1] hover:bg-[#F3CD97] text-[#5A3517] border border-[#DCC8A9] rounded text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5"
              >
                <span>{copiedRef ? 'Copied!' : 'Copy Reference'}</span>
              </button>
            </div>

            {/* Bank Transfer Instructions Card */}
            <div className="bg-[#5A3517] text-[#FAF4ED] p-6 sm:p-8 rounded-xl space-y-6 shadow-lux">
              <div className="flex items-center justify-between border-b border-[#C5A477]/30 pb-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#F3CD97]">
                    Official Bank Transfer Details
                  </h2>
                  <p className="text-xs text-[#FAF4ED]/80">
                    Direct transfer to the ADORNE BY HEEBA corporate account
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase text-[#C5A477] tracking-wider block">Total Payable</span>
                  <span className="font-serif text-2xl font-bold text-[#F3CD97]">
                    {formattedPrice(placedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#3D230E] p-4 rounded-lg border border-[#C5A477]/30">
                  <span className="text-[10px] uppercase text-[#C5A477] tracking-wider block">Bank Name</span>
                  <span className="font-semibold text-sm text-[#FAF4ED] block mt-1">
                    {offline?.bankName || 'Guaranty Trust Bank (GTBank)'}
                  </span>
                </div>

                <div className="bg-[#3D230E] p-4 rounded-lg border border-[#C5A477]/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-[#C5A477] tracking-wider block">Account Number</span>
                    <span className="font-mono text-base font-bold text-[#F3CD97] block mt-1">
                      {offline?.accountNumber || '0123456789'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(offline?.accountNumber || '0123456789', 'account')}
                    className="p-2 text-[#C5A477] hover:text-[#FAF4ED]"
                    aria-label="Copy account number"
                  >
                    <span className="text-[10px] uppercase tracking-wider font-semibold">
                      {copiedAccount ? 'Copied' : 'Copy'}
                    </span>
                  </button>
                </div>

                <div className="bg-[#3D230E] p-4 rounded-lg border border-[#C5A477]/30 sm:col-span-2">
                  <span className="text-[10px] uppercase text-[#C5A477] tracking-wider block">Beneficiary Account Name</span>
                  <span className="font-semibold text-sm text-[#FAF4ED] block mt-1">
                    {offline?.accountName || 'ADORNE BY HEEBA ENTERPRISES'}
                  </span>
                </div>
              </div>

              {/* Instructions Paragraph */}
              <div className="text-xs text-[#FAF4ED]/90 leading-relaxed bg-[#3D230E]/60 p-4 rounded-lg border border-[#C5A477]/20">
                <p className="font-semibold text-[#F3CD97] mb-1">Important Instructions:</p>
                <p>
                  {offline?.instructions ||
                    'Please transfer the exact amount above and input your Order Reference into the payment memo/remark field. Once received, our team will review the transfer and verify payment.'}
                </p>
              </div>
            </div>

            {/* Next Steps Card */}
            <div className="border border-[#DCC8A9] p-5 rounded-xl bg-[#FAF4ED] text-xs text-[#7A4D27] space-y-2">
              <h3 className="font-serif font-bold text-sm text-[#5A3517]">
                What Happens Next?
              </h3>
              <ol className="list-decimal list-inside space-y-1">
                <li>Make your bank transfer using your bank's mobile app, USSD, or counter deposit.</li>
                <li>The authorized store owner (Heeba) reviews the payment offline with the bank.</li>
                <li>Once confirmed, the order payment status switches to <strong>Verified</strong>.</li>
                <li>Your jewelry is prepared with luxury velvet packaging and dispatched to your delivery address.</li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#DCC8A9]">
              <Link
                to="/profile?tab=orders"
                className="w-full sm:w-auto px-6 py-3 bg-[#5A3517] hover:bg-[#3D230E] text-[#F3CD97] font-semibold text-xs tracking-wider uppercase rounded text-center transition-colors"
              >
                View Order in My Account
              </Link>
              <Link
                to="/shop"
                className="text-xs text-[#5A3517] hover:text-[#E98B50] font-semibold uppercase tracking-wider"
              >
                &larr; Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CHECKOUT FORM VIEW
  return (
    <div className="min-h-screen bg-[#FAF4ED] py-10 sm:py-16 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 pb-4 border-b border-[#DCC8A9]/60">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477] mb-1">
             Checkout
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517]">
            Complete Your Order
          </h1>
        </div>

        {!isAuthenticated && (
          <div className="mb-8 p-4 bg-[#FFF9F1] rounded-xl border border-[#C5A477] flex items-center justify-between gap-4 text-xs text-[#7A4D27]">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#E98B50] shrink-0" />
              <span>
                Please <strong>sign in</strong> or <strong>create an account</strong> so you can track your order history and receive delivery updates.
              </span>
            </div>
            <Link
              to="/login?redirect=/checkout"
              className="px-4 py-2 bg-[#F3CD97] text-[#5A3517] font-semibold uppercase tracking-wider rounded shrink-0 hover:bg-[#E8BE82]"
            >
              Sign In
            </Link>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-300 rounded-xl text-xs text-red-800 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Delivery Details Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="font-serif text-xl text-[#5A3517] pb-3 border-b border-[#DCC8A9]">
                1. Delivery &amp; Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="e.g. Amina Al-Mansoor"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">
                    Phone Number (for Courier &amp; WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. +234 706 422 6765"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-medium text-[#5A3517] block mb-1">
                    Email Address (for Order Updates) *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. amina@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-medium text-[#5A3517] block mb-1">
                    Street Address / Estate / Apartment *
                  </label>
                  <input
                    type="text"
                    name="street"
                    required
                    placeholder="e.g. 14 Admiralty Way, Lekki Phase 1"
                    value={formData.street}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">
                    City / Area *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="e.g. Osogbo / Osun"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>

                <div>
                  <label className="font-medium text-[#5A3517] block mb-1">
                    State *
                  </label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  >
                    <option value="Lagos">Lagos</option>
                    <option value="Abuja FCT">Abuja FCT</option>
                    <option value="Rivers">Rivers (Port Harcourt)</option>
                    <option value="Oyo">Oyo (Ibadan)</option>
                    <option value="Ogun">Ogun</option>
                    <option value="Kano">Kano</option>
                    <option value="Enugu">Enugu</option>
                    <option value="Delta">Delta</option>
                    <option value="Other Nigeria">Other Nigerian State</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="font-medium text-[#5A3517] block mb-1">
                    Delivery Notes / Gift Instructions (Optional)
                  </label>
                  <textarea
                    name="notes"
                    rows={2}
                    placeholder="Special delivery gate code, personalized gift ribbon message..."
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>
              </div>
            </div>

            {/* Offline Payment Notice */}
            <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 shadow-sm space-y-4">
              <h2 className="font-serif text-xl text-[#5A3517] pb-3 border-b border-[#DCC8A9]">
                2. Offline Payment Method
              </h2>
              <div className="p-4 bg-[#FAF4ED] rounded-xl border border-[#C5A477] flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-[#C5A477] shrink-0 mt-0.5" />
                <div className="text-xs text-[#7A4D27] space-y-1">
                  <p className="font-bold text-[#5A3517] text-sm">
                    Direct Bank Transfer Only
                  </p>
                  <p>
                    In accordance with our boutique policy, we accept direct bank transfers only. We do not store or process card numbers on our website.
                  </p>
                  <p className="text-[11px] text-[#C5A477] font-semibold pt-1">
                    Your order total will be locked, stock reserved, and full bank transfer details displayed immediately upon placing your order.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Review & Placement */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-8 shadow-lux space-y-6 sticky top-28">
              <h2 className="font-serif text-xl text-[#5A3517] pb-3 border-b border-[#DCC8A9]">
                Review Your Bag ({cartItems.length})
              </h2>

              {/* Items summary */}
              <div className="max-h-60 overflow-y-auto space-y-3 pr-2">
                {cartItems.map((item) => {
                  const product = item.product;
                  const price =
                    product.discountPrice > 0 ? product.discountPrice : product.price;

                  return (
                    <div
                      key={`${product._id}-${item.size}`}
                      className="flex items-center gap-3 text-xs"
                    >
                      <img
                        src={resolveImageUrl(product.images?.[0]?.url)}
                        alt={product.name}
                        onError={handleImageError}
                        className="w-12 h-12 rounded object-cover border border-[#DCC8A9]"
                      />
                      <div className="flex-1">
                        <p className="font-serif font-semibold text-[#5A3517] truncate">
                          {product.name}
                        </p>
                        <p className="text-[#7A4D27]">
                          Qty: {item.quantity} &bull; Size: {item.size}
                        </p>
                      </div>
                      <span className="font-semibold text-[#5A3517]">
                        {formattedPrice(price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 pt-4 border-t border-[#DCC8A9] text-xs">
                <div className="flex justify-between text-[#7A4D27]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#5A3517]">{formattedPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#7A4D27]">
                  <span>Shipping Fee</span>
                  <span className="font-semibold text-[#5A3517]">
                    {shippingFee === 0 ? 'Complimentary' : formattedPrice(shippingFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#DCC8A9] flex justify-between text-sm">
                  <span className="font-bold text-[#5A3517]">Total Payable</span>
                  <span className="font-serif text-2xl font-bold text-[#5A3517]">
                    {formattedPrice(total)}
                  </span>
                </div>
              </div>

              {/* Place Order CTA */}
              <button
                type="submit"
                disabled={loading || cartItems.length === 0}
                className={`w-full py-4 rounded-lg font-semibold text-xs tracking-[0.2em] uppercase transition-all shadow-md flex items-center justify-center gap-2 ${
                  loading
                    ? 'bg-[#E8BE82] text-[#5A3517] cursor-wait'
                    : 'bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517]'
                }`}
              >
                <span>{loading ? 'Processing Order...' : 'Place Order & View Bank Details'}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>

              <p className="text-[10px] text-center text-[#7A4D27]/80 uppercase tracking-widest">
                Bank Transfer Instructions Displayed Immediately After
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

