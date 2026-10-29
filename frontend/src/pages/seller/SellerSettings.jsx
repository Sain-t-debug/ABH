import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Settings, CheckCircle, AlertCircle } from '../../components/common/Icons';

export default function SellerSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Form state (field names mirror the StoreSetting mongoose schema)
  const [form, setForm] = useState({
    storeName: '',
    tagline: '',
    contactEmail: '',
    contactPhone: '',
    whatsappNumber: '',
    instagramHandle: '',
    address: '',
    announcementBar: '',
    announcementActive: false,
    standardShippingFee: '',
    freeShippingThreshold: '',
    offlinePaymentConfig: {
      bankName: '',
      accountName: '',
      accountNumber: '',
      instructions: '',
    },
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await api.getStoreSettings();
      const s = res.settings || {};
      setForm({
        storeName: s.storeName || 'Adorne By Heeba',
        tagline: s.tagline || '',
        contactEmail: s.contactEmail || '',
        contactPhone: s.contactPhone || '',
        whatsappNumber: s.whatsappNumber || '',
        instagramHandle: s.instagramHandle || '',
        address: s.address || '',
        announcementBar: s.announcementBar || '',
        announcementActive: s.announcementActive || false,
        standardShippingFee: s.standardShippingFee ?? '',
        freeShippingThreshold: s.freeShippingThreshold ?? '',
        offlinePaymentConfig: {
          bankName: s.offlinePaymentConfig?.bankName || '',
          accountName: s.offlinePaymentConfig?.accountName || '',
          accountNumber: s.offlinePaymentConfig?.accountNumber || '',
          instructions: s.offlinePaymentConfig?.instructions || '',
        },
      });
    } catch (err) {
      setErrorMsg(err.message || 'Failed to load store settings.');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handlePaymentChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      offlinePaymentConfig: { ...prev.offlinePaymentConfig, [name]: value },
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');
    try {
      await api.updateStoreSettings(form);
      setSuccessMsg('Store settings saved successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-[#C5A477] border-t-[#E98B50] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-[#F3CD97]/30 rounded-lg">
          <Settings className="w-6 h-6 text-[#5A3517]" />
        </div>
        <div>
          <h1 className="text-2xl font-serif font-semibold text-[#5A3517]">Store Settings</h1>
          <p className="text-sm text-[#5A3517]/60">Manage your store details and payment instructions</p>
        </div>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{successMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Store Info */}
        <section className="bg-white rounded-2xl border border-[#DCC8A9] p-6 shadow-sm">
          <h2 className="font-serif text-lg text-[#5A3517] mb-5 pb-3 border-b border-[#DCC8A9]">Store Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Store Name</label>
              <input
                type="text"
                name="storeName"
                value={form.storeName}
                onChange={handleChange}
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Tagline</label>
              <input
                type="text"
                name="tagline"
                value={form.tagline}
                onChange={handleChange}
                placeholder="Elegant Accessories for Every You"
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={form.contactEmail}
                onChange={handleChange}
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Contact Phone</label>
              <input
                type="tel"
                name="contactPhone"
                value={form.contactPhone}
                onChange={handleChange}
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">WhatsApp Number</label>
              <input
                type="tel"
                name="whatsappNumber"
                value={form.whatsappNumber}
                onChange={handleChange}
                placeholder="+234..."
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Instagram Handle</label>
              <input
                type="text"
                name="instagramHandle"
                value={form.instagramHandle}
                onChange={handleChange}
                placeholder="@adornebyheeba"
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Business Address</label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Lagos, Nigeria"
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
          </div>
        </section>

        {/* Announcement Bar */}
        <section className="bg-white rounded-2xl border border-[#DCC8A9] p-6 shadow-sm">
          <h2 className="font-serif text-lg text-[#5A3517] mb-5 pb-3 border-b border-[#DCC8A9]">Announcement Bar</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Announcement Text</label>
              <input
                type="text"
                name="announcementBar"
                value={form.announcementBar}
                onChange={handleChange}
                placeholder="Free delivery on orders above ₦50,000 · New arrivals every Friday"
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <div className={`relative w-11 h-6 rounded-full transition-colors ${form.announcementActive ? 'bg-[#E98B50]' : 'bg-[#DCC8A9]'}`}>
                <input
                  type="checkbox"
                  name="announcementActive"
                  checked={form.announcementActive}
                  onChange={handleChange}
                  className="sr-only"
                />
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.announcementActive ? 'translate-x-5' : ''}`} />
              </div>
              <span className="text-sm text-[#5A3517]">Show announcement bar on storefront</span>
            </label>
          </div>
        </section>

        {/* Shipping */}
        <section className="bg-white rounded-2xl border border-[#DCC8A9] p-6 shadow-sm">
          <h2 className="font-serif text-lg text-[#5A3517] mb-5 pb-3 border-b border-[#DCC8A9]">Shipping & Fees</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Standard Shipping Fee (₦)</label>
              <input
                type="number"
                name="standardShippingFee"
                value={form.standardShippingFee}
                onChange={handleChange}
                min="0"
                step="100"
                placeholder="3000"
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Free Shipping Threshold (₦)</label>
              <input
                type="number"
                name="freeShippingThreshold"
                value={form.freeShippingThreshold}
                onChange={handleChange}
                min="0"
                step="1000"
                placeholder="50000"
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
              />
            </div>
          </div>
          <p className="text-xs text-[#5A3517]/50 mt-3">Set free shipping threshold to 0 to disable free shipping offers.</p>
        </section>

        {/* Bank Transfer / Offline Payment */}
        <section className="bg-white rounded-2xl border border-[#DCC8A9] p-6 shadow-sm">
          <h2 className="font-serif text-lg text-[#5A3517] mb-2 pb-3 border-b border-[#DCC8A9]">Offline Payment Instructions</h2>
          <p className="text-xs text-[#5A3517]/60 mb-5">These details are shown to customers at checkout after placing an order.</p>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Bank Name</label>
                <input
                  type="text"
                  name="bankName"
                  value={form.offlinePaymentConfig.bankName}
                  onChange={handlePaymentChange}
                  placeholder="Opay / GTBank / Zenith..."
                  className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Account Number</label>
                <input
                  type="text"
                  name="accountNumber"
                  value={form.offlinePaymentConfig.accountNumber}
                  onChange={handlePaymentChange}
                  placeholder="0123456789"
                  className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Account Name</label>
                <input
                  type="text"
                  name="accountName"
                  value={form.offlinePaymentConfig.accountName}
                  onChange={handlePaymentChange}
                  placeholder="Heeba Accessories Ltd"
                  className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1]"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5A3517] mb-1.5">Additional Payment Instructions</label>
              <textarea
                name="instructions"
                value={form.offlinePaymentConfig.instructions}
                onChange={handlePaymentChange}
                rows={4}
                placeholder="After making payment, send your order reference and proof of payment to our WhatsApp number. Orders are processed after payment confirmation."
                className="w-full border border-[#DCC8A9] rounded-lg px-4 py-2.5 text-sm text-[#5A3517] focus:outline-none focus:border-[#C5A477] bg-[#FFF9F1] resize-none"
              />
            </div>
          </div>
        </section>

        {/* Save button */}
        <div className="flex justify-end pb-8">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-[#E98B50] text-white rounded-full font-medium tracking-wide hover:bg-[#d4773f] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving…
              </>
            ) : (
              'Save Settings'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

