import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  Instagram,
  MessageCircle,
  Share2,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from './Icons';
import LotusLogo from './LotusLogo';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const categories = [
    'Rings',
    'Earrings',
    'Necklaces',
    'Bracelets',
    'Anklets',
    'Bridal Collection',
    'More Accessories'
  ];

  const policies = [
    { name: 'Shipping & Delivery Policy', path: '/shipping-policy' },
    { name: 'Returns & Exchange Terms', path: '/returns-policy' },
    { name: 'Jewelry Care & Preservation', path: '/jewelry-care' },
    { name: 'Privacy & Data Protection', path: '/privacy-policy' },
    { name: 'Offline Payment Verification Guide', path: '/payment-guide' }
  ];

  return (
    <footer className="bg-[#5A3517] text-[#FAF4ED] pt-16 pb-12 border-t-2 border-[#C5A477]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#C5A477]/20">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-[#FFF9F1] p-4 rounded-lg inline-block shadow-lux">
              <LotusLogo variant="horizontal" size="md" />
            </div>

            <p className="text-[#F3CD97] font-serif italic text-lg tracking-wide">
              “Elegant Accessories for Every You”
            </p>

            <p className="text-sm text-[#FAF4ED]/80 leading-relaxed max-w-sm">
              Timeless pieces that add a touch of elegance to your everyday and special moments. Each design is thoughtfully curated to celebrate personal grace and enduring beauty.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#FAF4ED]/10 flex items-center justify-center text-[#F3CD97] hover:bg-[#F3CD97] hover:text-[#5A3517] transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/2348123456789"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#FAF4ED]/10 flex items-center justify-center text-[#F3CD97] hover:bg-[#F3CD97] hover:text-[#5A3517] transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#FAF4ED]/10 flex items-center justify-center text-[#F3CD97] hover:bg-[#F3CD97] hover:text-[#5A3517] transition-all"
                aria-label="Pinterest"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477] mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="text-[#FAF4ED]/75 hover:text-[#F3CD97] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Policies */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477] mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm">
              {policies.map((pol) => (
                <li key={pol.name}>
                  <Link
                    to={pol.path}
                    className="text-[#FAF4ED]/75 hover:text-[#F3CD97] transition-colors"
                  >
                    {pol.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-[#F3CD97] hover:underline transition-colors flex items-center gap-1 mt-3"
                >
                  <span>Concierge Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477] mb-4">
              Boutique Concierge
            </h4>
            <ul className="space-y-3 text-sm text-[#FAF4ED]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A477] shrink-0 mt-0.5" />
                <span>Victoria Island Boutique, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A477] shrink-0" />
                <a href="mailto:concierge@adornebyheeba.com" className="hover:text-[#F3CD97]">
                  concierge@adornebyheeba.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A477] shrink-0" />
                <a href="tel:+2348123456789" className="hover:text-[#F3CD97]">
                  +234 (0) 812 345 6789
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs text-[#F3CD97] font-medium uppercase tracking-wider mb-2">
                Join The Adorne Circle
              </p>
              {subscribed ? (
                <p className="text-xs text-green-300 flex items-center gap-1.5 py-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Welcome to the circle. Privileges await.</span>
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="bg-[#3D230E] border border-[#C5A477]/40 text-[#FAF4ED] placeholder-[#FAF4ED]/40 px-3 py-1.5 text-xs rounded focus:outline-none focus:border-[#F3CD97] flex-1"
                  />
                  <button
                    type="submit"
                    className="bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Offline Payment Trust Notice */}
        <div className="my-8 p-4 bg-[#3D230E]/60 border border-[#C5A477]/30 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FAF4ED]/80">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#F3CD97] shrink-0" />
            <div>
              <p className="font-semibold text-[#F3CD97]">Direct Offline Payment & Secure Bank Verification</p>
              <p>All orders are confirmed via verified Nigerian bank transfer. No online card details required.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#C5A477]">
            <Sparkles className="w-4 h-4" />
            <span>Guaranteed Tarnish-Resistant &amp; Handcrafted Quality</span>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF4ED]/50 pt-4">
          <p>&copy; {new Date().getFullYear()} ADORNE BY HEEBA. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 tracking-wider">
            Lagos &bull; Abuja &bull; Worldwide Shipping
          </p>
        </div>
      </div>
    </footer>
  );
}

