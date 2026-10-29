import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ShoppingBag,
  PackageCheck,
  Star,
  Sparkles,
  AlertCircle,
  ArrowRight
} from '../../components/common/Icons';
import api from '../../services/api';

export default function SellerDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockCount: 0,
    totalOrders: 0,
    pendingPaymentsCount: 0,
    totalVerifiedRevenue: 0,
    pendingReviewsCount: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [prodRes, orderRes, reviewRes] = await Promise.all([
          api.getSellerProducts(),
          api.getSellerOrders({ limit: 5 }),
          api.getSellerReviews({ status: 'pending' })
        ]);

        const prodList = prodRes.products || [];
        const lowStock = prodList.filter((p) => p.stock <= 5).length;

        setStats({
          totalProducts: prodRes.total || prodList.length,
          lowStockCount: prodRes.lowStockCount || lowStock,
          totalOrders: orderRes.total || 0,
          pendingPaymentsCount: orderRes.pendingPaymentsCount || 0,
          totalVerifiedRevenue: orderRes.totalVerifiedRevenue || 0,
          pendingReviewsCount: reviewRes.count || 0
        });

        setRecentOrders(orderRes.orders || []);
      } catch (err) {
        console.warn('Dashboard fetch error:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  return (
    <>
      <div className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477]">
            Authorized Store Administration
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal">
            Boutique Performance &amp; Operations
          </h1>
        </div>

        {/* Operational Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Total Verified Revenue */}
          <div className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-5 shadow-sm space-y-2">
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#C5A477] block">
              Verified Revenue (₦)
            </span>
            <span className="font-serif text-2xl font-bold text-[#5A3517] block">
              {formattedPrice(stats.totalVerifiedRevenue)}
            </span>
            <span className="text-[10px] text-emerald-800 font-semibold block">
              From verified bank transfers
            </span>
          </div>

          {/* Pending Payments Alert */}
          <div className="bg-[#FFF9F1] rounded-xl border border-amber-300 p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider font-bold text-amber-800">
                Pending Verification
              </span>
              <AlertCircle className="w-4 h-4 text-amber-600" />
            </div>
            <span className="font-serif text-2xl font-bold text-amber-900 block">
              {stats.pendingPaymentsCount} Orders
            </span>
            <Link
              to="/seller/orders?paymentStatus=pending"
              className="text-[10px] text-[#E98B50] font-bold hover:underline inline-block"
            >
              Verify Bank Transfers &rarr;
            </Link>
          </div>

          {/* Catalog Products */}
          <div className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-5 shadow-sm space-y-2">
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#C5A477] block">
              Catalog Masterpieces
            </span>
            <span className="font-serif text-2xl font-bold text-[#5A3517] block">
              {stats.totalProducts} Pieces
            </span>
            <Link
              to="/seller/products"
              className="text-[10px] text-[#7A4D27] hover:text-[#5A3517] font-medium inline-block"
            >
              Manage Catalog &rarr;
            </Link>
          </div>

          {/* Low Stock Alerts */}
          <div className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-5 shadow-sm space-y-2">
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#C5A477] block">
              Low Stock Warnings
            </span>
            <span className="font-serif text-2xl font-bold text-[#5A3517] block">
              {stats.lowStockCount} Products &le; 5
            </span>
            <span className="text-[10px] text-[#7A4D27] block">
              Artisanal restock recommended
            </span>
          </div>
        </div>

        {/* Recent Orders Overview */}
        <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#DCC8A9]">
            <h2 className="font-serif text-xl text-[#5A3517]">
              Recent Customer Orders
            </h2>
            <Link
              to="/seller/orders"
              className="text-xs font-semibold text-[#E98B50] hover:underline uppercase tracking-wider"
            >
              View All Orders &rarr;
            </Link>
          </div>

          {recentOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#DCC8A9] text-[#7A4D27] uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Order Ref</th>
                    <th className="pb-3 font-semibold">Customer</th>
                    <th className="pb-3 font-semibold">Total (₦)</th>
                    <th className="pb-3 font-semibold">Payment</th>
                    <th className="pb-3 font-semibold">Fulfillment</th>
                    <th className="pb-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCC8A9]/50">
                  {recentOrders.map((ord) => (
                    <tr key={ord._id} className="hover:bg-[#FAF4ED]/50 transition-colors">
                      <td className="py-3 font-mono font-bold text-[#5A3517]">
                        {ord.orderNumber}
                      </td>
                      <td className="py-3 text-[#5A3517]">
                        {ord.shippingAddress?.fullName}
                      </td>
                      <td className="py-3 font-semibold text-[#5A3517]">
                        {formattedPrice(ord.total)}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                            ord.paymentStatus === 'verified'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {ord.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 text-[#7A4D27] uppercase text-[10px]">
                        {ord.fulfillmentStatus}
                      </td>
                      <td className="py-3 text-right">
                        <Link
                          to="/seller/orders"
                          className="px-3 py-1 bg-[#F3CD97] text-[#5A3517] font-semibold rounded text-[10px] uppercase tracking-wider"
                        >
                          Review
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center py-8 text-xs text-[#7A4D27]">
              No orders placed yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

