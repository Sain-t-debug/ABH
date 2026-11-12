import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import LotusLogo from '../common/LotusLogo';
import {
  ShieldCheck,
  ShoppingBag,
  PackageCheck,
  Star,
  Sparkles,
  ArrowRight,
  LogOut,
  SlidersHorizontal,
  AlertCircle
} from '../common/Icons';
import { useAuth } from '../../context/AuthContext';

export default function SellerLayout({ children }) {
  const { user, isSeller, loading, logout } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF4ED] flex items-center justify-center">
        <Sparkles className="w-8 h-8 text-[#C5A477] animate-spin" />
      </div>
    );
  }

  // Security enforcement: If not authorized seller, redirect
  if (!user || user.role !== 'seller') {
    return (
      <div className="min-h-screen bg-[#FAF4ED] py-20 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-[#FFF9F1] border-2 border-red-300 rounded-2xl p-8 text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 bg-red-100 text-red-700 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-2xl text-[#5A3517] font-bold">
            Access Restricted
          </h1>
          <p className="text-xs text-[#7A4D27] leading-relaxed">
            This administrative dashboard is strictly reserved for the sole authorized boutique seller (Heeba).
          </p>
          <div className="pt-4 flex flex-col gap-2">
            <Link
              to="/login?redirect=/seller"
              className="py-2.5 px-4 bg-[#5A3517] text-[#F3CD97] text-xs font-semibold uppercase tracking-wider rounded"
            >
              Sign In with Authorized Seller Account
            </Link>
            <Link
              to="/"
              className="py-2.5 px-4 bg-transparent text-[#7A4D27] hover:text-[#5A3517] text-xs font-semibold uppercase tracking-wider"
            >
              Return to Public Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard Overview', path: '/seller', icon: ShieldCheck },
    { name: 'Product Catalog', path: '/seller/products', icon: ShoppingBag },
    { name: 'Featured Catalog', path: '/seller/featured', icon: Sparkles },
    { name: 'Orders & Payments', path: '/seller/orders', icon: PackageCheck },
    { name: 'Review Moderation', path: '/seller/reviews', icon: Star },
    { name: 'Store & Bank Settings', path: '/seller/settings', icon: SlidersHorizontal }
  ];

  return (
    <div className="min-h-screen bg-[#FAF4ED] flex flex-col lg:flex-row w-full max-w-full overflow-x-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-[#FFF9F1] border-b lg:border-b-0 lg:border-r border-[#DCC8A9] p-4 sm:p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="pb-4 border-b border-[#DCC8A9]">
            <LotusLogo variant="horizontal" size="sm" linkTo="/seller" />
            <span className="inline-block mt-2 px-2 py-0.5 bg-[#5A3517] text-[#F3CD97] text-[10px] uppercase font-bold tracking-widest rounded">
              Sole Seller Portal
            </span>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#F3CD97] text-[#5A3517] shadow-sm font-bold'
                      : 'text-[#7A4D27] hover:bg-[#FAF4ED] hover:text-[#5A3517]'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#C5A477]" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#DCC8A9] space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs text-[#7A4D27] hover:text-[#5A3517] font-medium"
          >
            <span>&larr; View Public Storefront</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 text-xs text-red-700 hover:text-red-900 font-semibold"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl w-full overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

