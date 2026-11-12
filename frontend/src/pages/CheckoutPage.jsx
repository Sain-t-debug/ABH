import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle,
  Copy,
  ArrowRight,
  Sparkles,
  ShoppingBag,
  AlertCircle,
  WhatsApp
} from '../components/common/Icons';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { resolveImageUrl, handleImageError } from '../utils/imageUtils';

const SELLER_WHATSAPP_NUMBER = '2347064226765';

const formatNaira = (price) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(price);

export const generateWhatsAppOrderMessage = ({
  orderNumber,
  cartItems,
  subtotal,
  shippingFee,
  total,
  deliveryDetails
}) => {
  let text = `✨ *NEW ORDER - ADORNE BY HEEBA* ✨\n\n`;
  text += `Hello Heeba, I would like to place an order from your boutique:\n\n`;

  if (orderNumber) {
    text += `📋 *Order Reference:* #${orderNumber}\n\n`;
  }

  text += `🛍️ *ITEMS TO ORDER:*\n`;
  cartItems.forEach((item, index) => {
    const p = item.product || {};
    const unitPrice =
      p.discountPrice > 0 && p.discountPrice < p.price ? p.discountPrice : p.price;
    const itemTotal = unitPrice * item.quantity;

    text += `${index + 1}. *${p.name || 'Jewelry Piece'}*\n`;
    text += `   • Quantity: ${item.quantity}`;
    if (item.size) text += ` | Size: ${item.size}`;
    text += `\n`;
    text += `   • Price: ${formatNaira(unitPrice)} each (Total: ${formatNaira(itemTotal)})\n\n`;
  });

  text += `━━━━━━━━━━━━━━━━━━━━━\n`;
  text += `💰 *Subtotal:* ${formatNaira(subtotal)}\n`;
  text += `🚚 *Shipping:* ${shippingFee === 0 ? 'Complimentary' : formatNaira(shippingFee)}\n`;
  text += `💵 *TOTAL AMOUNT:* ${formatNaira(total)}\n`;
  text += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

  if (deliveryDetails && (deliveryDetails.fullName || deliveryDetails.phone)) {
    text += `📍 *DELIVERY INFORMATION:*\n`;
    if (deliveryDetails.fullName) text += `• *Customer Name:* ${deliveryDetails.fullName}\n`;
    if (deliveryDetails.phone) text += `• *Phone:* ${deliveryDetails.phone}\n`;
    if (deliveryDetails.email) text += `• *Email:* ${deliveryDetails.email}\n`;
    if (deliveryDetails.street) {
      text += `• *Address:* ${deliveryDetails.street}${
        deliveryDetails.city ? ', ' + deliveryDetails.city : ''
      }${deliveryDetails.state ? ', ' + deliveryDetails.state : ''}\n`;
    }
    if (deliveryDetails.notes) text += `• *Delivery Notes:* ${deliveryDetails.notes}\n`;
    text += `\n`;
  }

  text += `Please confirm product availability and send account details for payment. Thank you!`;
  return text;
};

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
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');
  const [lastWhatsAppText, setLastWhatsAppText] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const formattedPrice = (price) => formatNaira(price);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'account') {
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } else if (type === 'ref') {
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } else if (type === 'message') {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError(null);

    if (cartItems.length === 0) {
      setError('Your shopping bag is empty.');
      return;
    }

    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.street.trim() || !formData.city.trim()) {
      setError('Please provide your full name, phone number, and delivery street address to proceed.');
      return;
    }

    setLoading(true);

    try {
      let createdOrder = null;
      let orderNum = null;

      // If customer is signed in, attempt backend persistence
      if (isAuthenticated) {
        try {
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
            createdOrder = res.order;
            orderNum = res.order.orderNumber;
          }
        } catch (apiErr) {
          console.warn('Backend order recording notice (proceeding with WhatsApp direct order):', apiErr.message);
        }
      }

      // If guest or backend was unreachable, build standard order object
      if (!createdOrder) {
        orderNum = 'ABH-' + Math.floor(100000 + Math.random() * 900000);
        createdOrder = {
          orderNumber: orderNum,
          total,
          subtotal,
          shippingFee,
          items: cartItems.map((item) => ({
            product: item.product,
            quantity: item.quantity,
            size: item.size,
            name: item.product.name,
            price: item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price
          })),
          shippingAddress: { ...formData },
          offlinePaymentDetails: {
            bankName: 'Guaranty Trust Bank (GTBank)',
            accountNumber: '0123456789',
            accountName: 'ADORNE BY HEEBA ENTERPRISES',
            instructions: 'Please transfer the exact total amount and input your Order Reference into the payment memo/remark field. Once transferred, message Heeba on WhatsApp to confirm.'
          }
        };
      }

      // Generate the exact WhatsApp message including all product names and individual prices
      const messageText = generateWhatsAppOrderMessage({
        orderNumber: orderNum,
        cartItems,
        subtotal,
        shippingFee,
        total,
        deliveryDetails: formData
      });

      const whatsappUrl = `https://wa.me/${SELLER_WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;

      setPlacedOrder(createdOrder);
      setLastWhatsAppUrl(whatsappUrl);
      setLastWhatsAppText(messageText);

      // Instantly open WhatsApp in a new tab/window
      try {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      } catch (openErr) {
        console.warn('Browser blocked automatic tab:', openErr);
      }

      clearCart();
    } catch (err) {
      setError(err.message || 'Failed to place order. Please reach out to us directly on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  // SUCCESS VIEW: Render WhatsApp Confirmation & Offline Bank Transfer Instructions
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
                Order Received &bull; Ready for WhatsApp Confirmation
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517]">
                Thank You, {placedOrder.shippingAddress?.fullName}
              </h1>
              <p className="text-xs text-[#7A4D27] max-w-md mx-auto">
                Your order for <strong className="text-[#5A3517]">{formattedPrice(placedOrder.total)}</strong> has been prepared. Click the WhatsApp button below to send your order directly to the seller for fast confirmation!
              </p>
            </div>

            {/* Direct WhatsApp Action Card */}
            <div className="bg-emerald-50 border-2 border-emerald-500/80 rounded-2xl p-6 sm:p-8 space-y-4 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <WhatsApp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#14532D]">
                    Send Order Directly to Heeba on WhatsApp
                  </h3>
                  <p className="text-xs text-[#166534]">
                    Your pre-formatted message includes every product, price, and your delivery address.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={lastWhatsAppUrl || `https://wa.me/${SELLER_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-6 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group text-center"
                >
                  <WhatsApp className="w-4 h-4 text-white" />
                  <span>Open WhatsApp &amp; Send Order ({formattedPrice(placedOrder.total)})</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                {lastWhatsAppText && (
                  <button
                    type="button"
                    onClick={() => handleCopy(lastWhatsAppText, 'message')}
                    className="py-3.5 px-4 bg-white hover:bg-emerald-100 text-[#14532D] border border-emerald-300 rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center justify-center gap-1.5"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copiedMessage ? 'Message Copied!' : 'Copy Text'}</span>
                  </button>
                )}
              </div>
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
                <p className="font-semibold text-[#F3CD97] mb-1">Payment Instructions:</p>
                <p>
                  {offline?.instructions ||
                    'Please transfer the exact amount above and input your Order Reference into the payment memo/remark field. Once completed, send your payment receipt to Heeba on WhatsApp.'}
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
                <li>Send your payment confirmation or receipt to Heeba on WhatsApp (+234 706 422 6765).</li>
                <li>Once confirmed, your order status is verified.</li>
                <li>Your jewelry is prepared with luxury packaging and dispatched to your delivery address.</li>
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
            Secure Checkout
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517]">
            Complete Your Order
          </h1>
          <p className="text-xs text-[#7A4D27] mt-1 font-light">
            Fill in your delivery details below. The final checkout button will take you directly to WhatsApp with your itemized order and price breakdown.
          </p>
        </div>

        {!isAuthenticated && (
          <div className="mb-8 p-4 bg-[#FFF9F1] rounded-xl border border-[#C5A477] flex items-center justify-between gap-4 text-xs text-[#7A4D27]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C5A477] shrink-0" />
              <span>
                Ordering as a guest is supported! If you wish to save your delivery address and view order history, you can{' '}
                <Link to="/login?redirect=/checkout" className="text-[#5A3517] underline font-bold">
                  sign in here
                </Link>.
              </span>
            </div>
            <Link
              to="/login?redirect=/checkout"
              className="px-3.5 py-1.5 bg-[#FAF4ED] text-[#5A3517] border border-[#DCC8A9] font-semibold uppercase tracking-wider rounded text-[11px] shrink-0 hover:bg-[#F3CD97]"
            >
              Sign In
            </Link>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-300 rounded-xl text-xs text-red-800 font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{error}</span>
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
                    Phone Number (for WhatsApp &amp; Courier) *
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
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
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
                    placeholder="e.g. Lekki / Ikeja / Abuja"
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
                    <option value="Oyo">Oyo (Ibadan)</option>
                    <option value="Ogun">Ogun</option>
                    <option value="Osun">Osun</option>
                    <option value="Rivers">Rivers (Port Harcourt)</option>
                    <option value="Delta">Delta</option>
                    <option value="Kano">Kano</option>
                    <option value="Kaduna">Kaduna</option>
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

            {/* Offline & WhatsApp Payment Notice */}
            <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 shadow-sm space-y-4">
              <h2 className="font-serif text-xl text-[#5A3517] pb-3 border-b border-[#DCC8A9]">
                2. Seamless Order &amp; Payment Verification
              </h2>
              <div className="p-4 bg-[#FAF4ED] rounded-xl border border-[#C5A477] flex items-start gap-3">
                <WhatsApp className="w-6 h-6 text-[#25D366] shrink-0 mt-0.5" />
                <div className="text-xs text-[#7A4D27] space-y-1">
                  <p className="font-bold text-[#5A3517] text-sm">
                    Direct WhatsApp Checkout with the Seller
                  </p>
                  <p>
                    When you click the final button, you will be taken directly to the seller's WhatsApp with an automatic message containing your items, individual prices, and delivery details.
                  </p>
                  <p className="text-[11px] text-[#C5A477] font-semibold pt-1">
                    You can finalize payment directly via bank transfer and receive priority confirmation from Heeba.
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
              <div className="max-h-64 overflow-y-auto space-y-3 pr-2">
                {cartItems.map((item) => {
                  const product = item.product;
                  const price =
                    product.discountPrice > 0 ? product.discountPrice : product.price;

                  return (
                    <div
                      key={`${product._id}-${item.size}`}
                      className="flex items-center gap-3 text-xs bg-[#FAF4ED]/60 p-2.5 rounded-lg border border-[#DCC8A9]/50"
                    >
                      <img
                        src={resolveImageUrl(product.images?.[0]?.url)}
                        alt={product.name}
                        onError={handleImageError}
                        className="w-12 h-12 rounded object-cover border border-[#DCC8A9]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif font-semibold text-[#5A3517] truncate">
                          {product.name}
                        </p>
                        <p className="text-[#7A4D27] text-[11px]">
                          Qty: {item.quantity} {item.size && `• Size: ${item.size}`}
                        </p>
                        <p className="text-[#C5A477] font-semibold text-[11px]">
                          {formattedPrice(price)} each
                        </p>
                      </div>
                      <span className="font-bold text-[#5A3517] shrink-0">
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
                    {shippingFee === 0 ? (
                      <span className="text-emerald-700 font-bold uppercase tracking-wider">
                        Complimentary
                      </span>
                    ) : (
                      formattedPrice(shippingFee)
                    )}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#DCC8A9] flex justify-between text-sm">
                  <span className="font-bold text-[#5A3517]">Total Payable</span>
                  <span className="font-serif text-2xl font-bold text-[#5A3517]">
                    {formattedPrice(total)}
                  </span>
                </div>
              </div>

              {/* FINAL CHECKOUT BUTTON: Takes customer to Seller's WhatsApp with automatic price message */}
              <button
                type="submit"
                disabled={loading || cartItems.length === 0}
                className={`w-full py-4 px-5 rounded-xl font-bold transition-all shadow-lg flex flex-col items-center justify-center gap-1 text-center ${
                  loading
                    ? 'bg-[#E8BE82] text-[#5A3517] cursor-wait'
                    : 'bg-[#25D366] hover:bg-[#20ba59] text-white hover:shadow-xl active:scale-[0.99]'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <WhatsApp className="w-5 h-5 text-white shrink-0" />
                  <span className="uppercase tracking-wider text-xs sm:text-sm font-semibold">
                    {loading ? 'Preparing Order...' : 'Complete Order on WhatsApp'}
                  </span>
                  {!loading && <ArrowRight className="w-4 h-4 text-white shrink-0" />}
                </div>
                {!loading && (
                  <span className="text-[11px] text-white/95 font-medium tracking-normal">
                    Automatic order message with total {formattedPrice(total)}
                  </span>
                )}
              </button>

              <div className="pt-2 text-center space-y-1">
                <p className="text-[10px] text-[#7A4D27] uppercase tracking-widest flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C5A477]" />
                  <span>Verified Boutique &bull; +234 706 422 6765</span>
                </p>
                <p className="text-[10px] text-[#7A4D27]/70">
                  Pre-filled WhatsApp message will launch immediately upon clicking
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}


