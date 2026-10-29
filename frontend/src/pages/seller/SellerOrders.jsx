import React, { useState, useEffect } from 'react';
import {
  PackageCheck,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  Search,
  Filter,
  Eye,
  X
} from '../../components/common/Icons';
import api from '../../services/api';

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [fulfillmentFilter, setFulfillmentFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [actionSuccess, setActionSuccess] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.getSellerOrders({
        paymentStatus: paymentFilter,
        fulfillmentStatus: fulfillmentFilter,
        search
      });
      if (res.success && res.orders) {
        setOrders(res.orders);
      }
    } catch (err) {
      console.warn('Failed to load seller orders:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [paymentFilter, fulfillmentFilter, search]);

  const handleVerifyPayment = async (orderId) => {
    const notes = prompt('Enter optional payment reference or bank narration note (e.g. GTB Transfer received):', 'Bank Transfer Confirmed');
    if (notes === null) return; // User cancelled

    setVerifying(true);
    try {
      const res = await api.verifyPayment(orderId, notes);
      if (res.success) {
        setActionSuccess(`Payment for order verified!`);
        setTimeout(() => setActionSuccess(null), 3000);
        fetchOrders();
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder(res.order);
        }
      }
    } catch (err) {
      alert('Verification failed: ' + err.message);
    } finally {
      setVerifying(false);
    }
  };

  const handleFulfillmentChange = async (orderId, newStatus) => {
    try {
      const res = await api.updateFulfillmentStatus(orderId, newStatus);
      if (res.success) {
        setActionSuccess(`Fulfillment status updated to ${newStatus}`);
        setTimeout(() => setActionSuccess(null), 3000);
        fetchOrders();
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder(res.order);
        }
      }
    } catch (err) {
      alert('Status update failed: ' + err.message);
    }
  };

  const formattedPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0
    }).format(price);

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#DCC8A9] gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477]">
              Concierge Order Desk
            </p>
            <h1 className="font-serif text-3xl text-[#5A3517]">
              Customer Orders &amp; Offline Payments
            </h1>
          </div>
        </div>

        {actionSuccess && (
          <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-semibold rounded-lg flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-700" />
            <span>{actionSuccess}</span>
          </div>
        )}

        {/* Filter Bar */}
        <div className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by order # or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
            >
              <option value="all">All Payment Statuses</option>
              <option value="pending">Pending Payment</option>
              <option value="verified">Payment Verified</option>
              <option value="failed">Failed / Declined</option>
            </select>

            <select
              value={fulfillmentFilter}
              onChange={(e) => setFulfillmentFilter(e.target.value)}
              className="p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
            >
              <option value="all">All Fulfillment Statuses</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] overflow-hidden shadow-sm">
          {loading ? (
            <div className="py-16 text-center text-xs text-[#7A4D27]">
              Loading orders...
            </div>
          ) : orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-[#DCC8A9] text-[#7A4D27] uppercase tracking-wider bg-[#FAF4ED]">
                    <th className="py-3 px-4 font-semibold">Order Reference</th>
                    <th className="py-3 px-4 font-semibold">Customer &amp; Phone</th>
                    <th className="py-3 px-4 font-semibold">Total (₦)</th>
                    <th className="py-3 px-4 font-semibold">Payment Status</th>
                    <th className="py-3 px-4 font-semibold">Fulfillment</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCC8A9]/50">
                  {orders.map((ord) => (
                    <tr key={ord._id} className="hover:bg-[#FAF4ED]/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#5A3517]">
                        {ord.orderNumber}
                        <span className="block text-[10px] text-[#7A4D27] font-normal">
                          {new Date(ord.createdAt).toLocaleDateString()}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-[#5A3517]">
                        <p className="font-semibold">{ord.shippingAddress?.fullName}</p>
                        <p className="text-[11px] text-[#7A4D27]">{ord.shippingAddress?.phone}</p>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-sm text-[#5A3517]">
                        {formattedPrice(ord.total)}
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${
                            ord.paymentStatus === 'verified'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}
                        >
                          {ord.paymentStatus === 'verified'
                            ? 'Verified'
                            : 'Pending Offline'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          value={ord.fulfillmentStatus}
                          onChange={(e) =>
                            handleFulfillmentChange(ord._id, e.target.value)
                          }
                          className="p-1 bg-[#FAF4ED] border border-[#DCC8A9] rounded text-[11px] uppercase font-semibold text-[#5A3517]"
                        >
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4 text-right space-x-2">
                        {ord.paymentStatus === 'pending' && (
                          <button
                            type="button"
                            onClick={() => handleVerifyPayment(ord._id)}
                            className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-[10px] font-bold uppercase tracking-wider shadow-sm transition-colors"
                          >
                            Verify Payment
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(ord)}
                          className="px-2.5 py-1 bg-[#FAF4ED] hover:bg-[#F3CD97] text-[#5A3517] border border-[#DCC8A9] rounded text-[10px] font-semibold uppercase tracking-wider"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center text-xs text-[#7A4D27]">
              No orders found matching filters.
            </div>
          )}
        </div>

        {/* ORDER DETAILS MODAL */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-[#FFF9F1] rounded-2xl border-2 border-[#C5A477] p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#DCC8A9] pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#C5A477]">
                    Order Management
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#5A3517]">
                    {selectedOrder.orderNumber}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="p-1 text-[#5A3517] hover:text-[#E98B50]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Delivery info */}
              <div className="bg-[#FAF4ED] p-4 rounded-xl border border-[#DCC8A9] text-xs space-y-1">
                <p className="font-bold text-[#5A3517] text-sm">Delivery Destination:</p>
                <p><strong>Name:</strong> {selectedOrder.shippingAddress?.fullName}</p>
                <p><strong>Phone:</strong> {selectedOrder.shippingAddress?.phone}</p>
                <p><strong>Email:</strong> {selectedOrder.shippingAddress?.email}</p>
                <p>
                  <strong>Address:</strong> {selectedOrder.shippingAddress?.street},{' '}
                  {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state}
                </p>
                {selectedOrder.shippingAddress?.notes && (
                  <p><strong>Notes:</strong> {selectedOrder.shippingAddress.notes}</p>
                )}
              </div>

              {/* Items */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#5A3517] uppercase tracking-wider">
                  Purchased Items:
                </h4>
                {selectedOrder.items?.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-xs p-2.5 bg-[#FAF4ED] rounded border border-[#DCC8A9]"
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

              {/* Totals */}
              <div className="space-y-1 text-xs border-t border-[#DCC8A9] pt-3">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formattedPrice(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{formattedPrice(selectedOrder.shippingFee)}</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-[#5A3517] pt-1 border-t border-[#DCC8A9]">
                  <span>Total Amount:</span>
                  <span>{formattedPrice(selectedOrder.total)}</span>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-[#DCC8A9] flex items-center justify-between gap-3">
                {selectedOrder.paymentStatus === 'pending' ? (
                  <button
                    type="button"
                    onClick={() => handleVerifyPayment(selectedOrder._id)}
                    className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold uppercase tracking-wider rounded-lg text-xs"
                  >
                    Verify &amp; Confirm Offline Payment Receipt
                  </button>
                ) : (
                  <div className="p-3 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-lg w-full text-center">
                    Payment Verified on {selectedOrder.verifiedAt ? new Date(selectedOrder.verifiedAt).toLocaleString() : 'Record'}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

