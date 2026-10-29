import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  CheckCircle,
  ArrowRight,
  ShieldCheck
} from '../components/common/Icons';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Concierge Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-12 sm:py-20 border-b border-[#DCC8A9]/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A477] mb-2">
            Client Relations
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal">
            Boutique Concierge &amp; Inquiries
          </h1>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto mt-4 mb-3" />
          <p className="text-sm text-[#7A4D27] font-light">
            Whether inquiring about custom bridal fittings, offline bank transfer verification, or bespoke sizing, our team is at your dedicated service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-8 shadow-lux space-y-6">
              <h2 className="font-serif text-xl text-[#5A3517] pb-3 border-b border-[#DCC8A9]">
                Boutique Showroom
              </h2>

              <ul className="space-y-5 text-xs text-[#7A4D27]">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C5A477] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#5A3517] block">Lagos Boutique</span>
                    <span>Victoria Island Showroom, Lagos, Nigeria</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C5A477] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#5A3517] block">Direct Email</span>
                    <a href="mailto:concierge@adornebyheeba.com" className="hover:text-[#E98B50]">
                      concierge@adornebyheeba.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C5A477] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#5A3517] block">Phone &amp; VIP Line</span>
                    <a href="tel:+2348123456789" className="hover:text-[#E98B50]">
                      +234 (0) 812 345 6789
                    </a>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#DCC8A9]">
                <a
                  href="https://wa.me/2348123456789"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs tracking-wider uppercase rounded-lg shadow transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp Concierge</span>
                </a>
              </div>
            </div>

            {/* Offline Payment Advisory */}
            <div className="bg-[#FAF4ED] rounded-xl border border-[#DCC8A9] p-5 text-xs text-[#7A4D27] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C5A477] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#5A3517] mb-0.5">Payment Verification Advisory</p>
                <p className="leading-relaxed">
                  Have you already placed an order and transferred funds? Our team automatically reviews transfers against order reference numbers. You may also notify us via WhatsApp for instant priority confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-10 shadow-lux">
              <h2 className="font-serif text-xl text-[#5A3517] pb-3 border-b border-[#DCC8A9] mb-6">
                Send Us a Message
              </h2>

              {submitted ? (
                <div className="text-center py-12 space-y-3">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-serif text-xl text-[#5A3517]">Message Received</h3>
                  <p className="text-xs text-[#7A4D27] max-w-sm mx-auto">
                    Thank you for reaching out to ADORNE BY HEEBA. Our boutique concierge will respond to your inquiry promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-medium text-[#5A3517] block mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Zainab Bello"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                      />
                    </div>

                    <div>
                      <label className="font-medium text-[#5A3517] block mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="zainab@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-medium text-[#5A3517] block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+234 812 345 6789"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                      />
                    </div>

                    <div>
                      <label className="font-medium text-[#5A3517] block mb-1">Inquiry Purpose</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                      >
                        <option value="General Concierge Inquiry">General Concierge Inquiry</option>
                        <option value="Bridal Suite Consultation">Bridal Suite Consultation</option>
                        <option value="Offline Bank Transfer Verification">Offline Bank Transfer Verification</option>
                        <option value="Custom Sizing / Engraving">Custom Sizing / Engraving</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-medium text-[#5A3517] block mb-1">Your Message *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Share your inquiry or custom jewelry specifications..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded-lg shadow-sm transition-all"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

