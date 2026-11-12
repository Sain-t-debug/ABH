import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  LogOut,
  PackageCheck,
  ArrowRight,
  Phone
} from './Icons';
import LotusLogo from './LotusLogo';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import api from '../../services/api';

const DEFAULT_ANNOUNCEMENT =
  'Complimentary Luxury Gift Packaging on All Orders • Direct Offline Bank Transfer Verification';

export default function Navbar() {
  const [announcement, setAnnouncement] = useState({
    text: DEFAULT_ANNOUNCEMENT,
    active: true
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { user, isAuthenticated, isSeller, logout } = useAuth();
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load the seller-configured announcement bar (falls back to defaults)
  useEffect(() => {
    let cancelled = false;

    api
      .getStoreSettings()
      .then((res) => {
        if (cancelled || !res?.settings) return;
        const settings = res.settings;
        setAnnouncement({
          text: settings.announcementBar || DEFAULT_ANNOUNCEMENT,
          active: settings.announcementActive !== false
        });
      })
      .catch(() => {
        // Keep the default announcement if the API is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountDropdownOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/collections' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full max-w-full transition-all duration-300 overflow-x-clip">
      {/* Announcement Bar */}
      {announcement.active && (
        <div className="bg-[#5A3517] text-[#FAF4ED] text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4 text-center tracking-wide sm:tracking-wider font-light flex items-center justify-center gap-1.5 sm:gap-2 border-b border-[#C5A477]/30 overflow-hidden">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F3CD97] animate-pulse shrink-0" />
          <span className="truncate sm:overflow-visible">{announcement.text}</span>
        </div>
      )}

      {/* Main Navigation Bar */}
      <nav
        className={`w-full max-w-full transition-all duration-300 border-b border-[#DCC8A9]/50 ${
          isScrolled
            ? 'bg-[#FAF4ED]/95 backdrop-blur-md shadow-lux py-2.5 sm:py-3'
            : 'bg-[#FAF4ED] py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-1 sm:gap-4">
            {/* Rebuilt Hamburger Menu Button */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1 text-[#5A3517] hover:text-[#E98B50] hover:bg-[#F3CD97]/30 active:scale-95 transition-all focus:outline-none"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                <span
                  className={`block h-[2px] w-5 bg-current rounded-full transition-all duration-300 origin-center ${
                    mobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''
                  }`}
                />
                <span
                  className={`block h-[2px] w-5 bg-current rounded-full transition-all duration-200 ${
                    mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[2px] w-5 bg-current rounded-full transition-all duration-300 origin-center ${
                    mobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''
                  }`}
                />
              </button>
            </div>

            {/* Brand Logo */}
            <div className="flex items-center justify-center lg:justify-start min-w-0 shrink">
              <LotusLogo variant="horizontal" size="md" />
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm tracking-[0.15em] uppercase font-medium transition-colors duration-200 relative py-1 ${
                    location.pathname === link.path
                      ? 'text-[#5A3517] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#C5A477]'
                      : 'text-[#7A4D27] hover:text-[#5A3517]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Action Icons */}
            <div className="flex items-center space-x-0.5 sm:space-x-3 md:space-x-4 shrink-0">
              {/* Search Icon */}
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1.5 sm:p-2 text-[#5A3517] hover:text-[#E98B50] transition-colors focus:outline-none"
                aria-label="Search jewelry catalog"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Wishlist Link */}
              <Link
                to="/wishlist"
                className="p-1.5 sm:p-2 text-[#5A3517] hover:text-[#E98B50] transition-colors relative focus:outline-none"
                aria-label="Wishlist"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute 0 top-0.5 right-0.5 sm:top-1 sm:right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#E98B50] text-white text-[9px] sm:text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Link */}
              <Link
                to="/cart"
                className="p-1.5 sm:p-2 text-[#5A3517] hover:text-[#E98B50] transition-colors relative focus:outline-none"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                {itemCount > 0 && (
                  <span className="absolute 0 top-0.5 right-0.5 sm:top-1 sm:right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#C5A477] text-white text-[9px] sm:text-[10px] font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>

              {/* Account Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                  className="p-1.5 sm:p-2 text-[#5A3517] hover:text-[#E98B50] transition-colors flex items-center gap-0.5 sm:gap-1 focus:outline-none"
                  aria-label="Customer Account"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  <ChevronDown className="w-3.5 h-3.5 text-[#C5A477] hidden sm:block" />
                </button>

                {accountDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 sm:w-64 max-w-[calc(100vw-1.5rem)] bg-[#FFF9F1] rounded-lg shadow-lux border border-[#DCC8A9] py-2 z-50">
                    {isAuthenticated ? (
                      <div>
                        <div className="px-4 py-2 border-b border-[#DCC8A9]/40">
                          <p className="text-xs text-[#7A4D27] uppercase tracking-wider">Signed in as</p>
                          <p className="text-sm font-semibold text-[#5A3517] truncate">{user?.name}</p>
                          <span
                            className={`inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded mt-1 ${
                              isSeller ? 'bg-[#5A3517] text-[#F3CD97]' : 'bg-[#F7EBDD] text-[#7A4D27]'
                            }`}
                          >
                            {user?.role === 'seller' ? 'Authorized Seller' : 'Customer'}
                          </span>
                        </div>

                        {/* Seller Dashboard Link (Visible to Authorized Seller Only) */}
                        {isSeller && (
                          <Link
                            to="/seller"
                            onClick={() => setAccountDropdownOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-[#5A3517] font-semibold bg-[#F7EBDD]/60 hover:bg-[#F3CD97]/40 transition-colors"
                          >
                            <ShieldCheck className="w-4 h-4 text-[#E98B50]" />
                            <span>Seller Dashboard</span>
                          </Link>
                        )}

                        <Link
                          to="/profile"
                          onClick={() => setAccountDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-[#5A3517] hover:bg-[#F7EBDD]/50 transition-colors"
                        >
                          <User className="w-4 h-4 text-[#C5A477]" />
                          <span>My Account</span>
                        </Link>

                        <Link
                          to="/profile?tab=orders"
                          onClick={() => setAccountDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-[#5A3517] hover:bg-[#F7EBDD]/50 transition-colors"
                        >
                          <PackageCheck className="w-4 h-4 text-[#C5A477]" />
                          <span>Order History</span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setAccountDropdownOpen(false);
                          }}
                          className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors border-t border-[#DCC8A9]/40"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    ) : (
                      <div className="py-1">
                        <Link
                          to="/login"
                          onClick={() => setAccountDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-[#5A3517] font-medium hover:bg-[#F7EBDD]/50 transition-colors"
                        >
                          Sign In
                        </Link>
                        <Link
                          to="/register"
                          onClick={() => setAccountDropdownOpen(false)}
                          className="block px-4 py-2 text-sm text-[#E98B50] font-medium hover:bg-[#F7EBDD]/50 transition-colors"
                        >
                          Create Account
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#DCC8A9]/60 bg-[#FFF9F1] px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center gap-2">
              <Search className="w-5 h-5 text-[#C5A477]" />
              <input
                type="text"
                placeholder="Search rings, earrings, bridal sets, freshwater pearls..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-transparent border-none text-[#5A3517] placeholder-[#7A4D27]/60 text-sm focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                className="px-4 py-1.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] text-xs font-semibold tracking-wider uppercase rounded transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#7A4D27] hover:text-[#5A3517]"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Rebuilt Mobile Navigation Drawer & Backdrop */}
        <div
          className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Backdrop overlay */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
          />

          {/* Drawer content canvas */}
          <div
            className={`absolute inset-y-0 left-0 w-[88vw] max-w-sm sm:max-w-md bg-[#FAF4ED] shadow-2xl flex flex-col border-r border-[#DCC8A9] transform transition-transform duration-300 ease-out z-10 ${
              mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            {/* Drawer Header */}
            <div className="px-5 py-4 border-b border-[#DCC8A9]/70 bg-[#FFF9F1] flex items-center justify-between">
              <LotusLogo variant="horizontal" size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#5A3517] hover:text-[#E98B50] hover:bg-[#F7EBDD] transition-colors focus:outline-none"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {/* Mobile Search Box */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search watches, perfumes, jewelry..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-14 py-2.5 rounded-lg bg-[#FFF9F1] border border-[#DCC8A9] text-[#5A3517] placeholder-[#7A4D27]/60 text-xs focus:outline-none focus:border-[#C5A477] transition-all"
                />
                <Search className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                {searchQuery.trim() && (
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#F3CD97] text-[#5A3517] text-[10px] font-bold uppercase rounded shadow-sm"
                  >
                    Go
                  </button>
                )}
              </form>

              {/* Main Navigation Links */}
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A477] mb-2 px-1">
                  Menu
                </p>
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs uppercase tracking-[0.18em] font-medium transition-all ${
                        isActive
                          ? 'bg-[#F3CD97]/40 text-[#5A3517] font-semibold border-l-4 border-[#C5A477]'
                          : 'text-[#7A4D27] hover:text-[#5A3517] hover:bg-[#FFF9F1]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${isActive ? 'text-[#5A3517]' : 'text-[#C5A477]/60'}`} />
                    </Link>
                  );
                })}
              </div>

              {/* Curated Department Shortcuts */}
              <div className="pt-1">
                <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A477] mb-2.5 px-1">
                  Featured Selections
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link
                    to="/shop?category=More+Accessories"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 bg-[#FFF9F1] rounded-lg border border-[#DCC8A9]/80 hover:border-[#C5A477] transition-all flex flex-col justify-between"
                  >
                    <span className="font-serif text-sm font-semibold text-[#5A3517]">Swiss Watches</span>
                    <span className="text-[10px] text-[#C5A477] mt-1 font-medium">Dexcar Datejust</span>
                  </Link>

                  <Link
                    to="/shop?category=Bridal+Collection"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 bg-[#FFF9F1] rounded-lg border border-[#DCC8A9]/80 hover:border-[#C5A477] transition-all flex flex-col justify-between"
                  >
                    <span className="font-serif text-sm font-semibold text-[#5A3517]">Bridal Suite</span>
                    <span className="text-[10px] text-[#C5A477] mt-1 font-medium">Combs &amp; Pearls</span>
                  </Link>

                  <Link
                    to="/shop?category=Perfumes"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 bg-[#FFF9F1] rounded-lg border border-[#DCC8A9]/80 hover:border-[#C5A477] transition-all flex flex-col justify-between"
                  >
                    <span className="font-serif text-sm font-semibold text-[#5A3517]">Perfumes</span>
                    <span className="text-[10px] text-[#C5A477] mt-1 font-medium">Mutheer &amp; Oud</span>
                  </Link>

                  <Link
                    to="/shop?category=Necklaces"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 bg-[#FFF9F1] rounded-lg border border-[#DCC8A9]/80 hover:border-[#C5A477] transition-all flex flex-col justify-between"
                  >
                    <span className="font-serif text-sm font-semibold text-[#5A3517]">Gold Suites</span>
                    <span className="text-[10px] text-[#C5A477] mt-1 font-medium">Pendants &amp; Chains</span>
                  </Link>
                </div>
              </div>

              {/* Account / Authentication Card */}
              <div className="pt-1">
                <div className="p-4 bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] space-y-3">
                  {isAuthenticated ? (
                    <>
                      <div className="flex items-center justify-between pb-2 border-b border-[#DCC8A9]/50">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#7A4D27]">Signed in as</p>
                          <p className="text-sm font-semibold text-[#5A3517] truncate">{user?.name}</p>
                        </div>
                        <span
                          className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                            isSeller ? 'bg-[#5A3517] text-[#F3CD97]' : 'bg-[#F7EBDD] text-[#7A4D27]'
                          }`}
                        >
                          {user?.role === 'seller' ? 'Authorized Seller' : 'Customer'}
                        </span>
                      </div>

                      {isSeller && (
                        <Link
                          to="/seller"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#5A3517] hover:bg-[#43260F] text-[#F3CD97] text-xs font-semibold uppercase tracking-wider rounded transition-colors shadow-sm"
                        >
                          <ShieldCheck className="w-4 h-4 text-[#F3CD97]" />
                          <span>Seller Dashboard</span>
                        </Link>
                      )}

                      <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                        <Link
                          to="/profile"
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-2 px-3 bg-[#F7EBDD] hover:bg-[#F3CD97]/40 text-[#5A3517] text-center rounded font-medium transition-colors"
                        >
                          My Account
                        </Link>
                        <Link
                          to="/profile?tab=orders"
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-2 px-3 bg-[#F7EBDD] hover:bg-[#F3CD97]/40 text-[#5A3517] text-center rounded font-medium transition-colors"
                        >
                          My Orders
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setMobileMenuOpen(false);
                        }}
                        className="w-full text-center text-xs text-red-700 hover:text-red-900 pt-2 flex items-center justify-center gap-1.5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-xs text-[#7A4D27] leading-snug">
                        Sign in to track orders, manage wishlists, and receive concierge updates.
                      </p>
                      <div className="flex gap-2 pt-1">
                        <Link
                          to="/login"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex-1 py-2 text-center text-xs uppercase tracking-wider font-semibold border border-[#5A3517] text-[#5A3517] rounded hover:bg-[#FAF4ED] transition-colors"
                        >
                          Sign In
                        </Link>
                        <Link
                          to="/register"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex-1 py-2 text-center text-xs uppercase tracking-wider font-semibold bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] rounded transition-colors"
                        >
                          Register
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="px-5 py-4 border-t border-[#DCC8A9]/70 bg-[#FFF9F1] space-y-2 text-xs">
              <a
                href="https://wa.me/2347064226765"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#5A3517] text-[#FAF4ED] font-semibold text-[11px] uppercase tracking-wider hover:bg-[#43260F] transition-colors shadow-sm"
              >
                <Phone className="w-3.5 h-3.5 text-[#F3CD97]" />
                <span>WhatsApp Boutique Concierge</span>
              </a>
              <p className="text-[10px] text-center text-[#7A4D27] tracking-wide pt-1">
                Verified Bank Transfer &bull; Complimentary Gift Box &bull; Nationwide Dispatch
              </p>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

