import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, X, AlertCircle } from '../../components/common/Icons';
import api from '../../services/api';

export default function SellerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [actionSuccess, setActionSuccess] = useState(null);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await api.getSellerReviews({ status: statusFilter });
      if (res.success && res.reviews) {
        setReviews(res.reviews);
      }
    } catch (err) {
      console.warn('Failed to load reviews:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [statusFilter]);

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await api.updateReviewStatus(id, status);
      if (res.success) {
        setActionSuccess(`Review marked as ${status}`);
        setTimeout(() => setActionSuccess(null), 3000);
        fetchReviews();
      }
    } catch (err) {
      alert('Failed to update review status: ' + err.message);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#DCC8A9] gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477]">
              Brand Integrity
            </p>
            <h1 className="font-serif text-3xl text-[#5A3517]">
              Customer Review Moderation
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#7A4D27] font-semibold">Filter:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="p-2 bg-[#FFF9F1] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none"
            >
              <option value="all">All Reviews</option>
              <option value="pending">Pending Approval</option>
              <option value="approved">Approved &amp; Live</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {actionSuccess && (
          <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-semibold rounded-lg flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-700" />
            <span>{actionSuccess}</span>
          </div>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {loading ? (
            <div className="py-16 text-center text-xs text-[#7A4D27] bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9]">
              Loading submitted reviews...
            </div>
          ) : reviews.length > 0 ? (
            reviews.map((rev) => (
              <div
                key={rev._id}
                className="bg-[#FFF9F1] rounded-xl border border-[#DCC8A9] p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#E98B50]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4"
                          fill={i < rev.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <span className="font-serif font-bold text-sm text-[#5A3517]">
                      {rev.title}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        rev.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : rev.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {rev.status}
                    </span>
                  </div>

                  <p className="text-xs text-[#7A4D27] leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#7A4D27] pt-1">
                    <span>
                      <strong>Customer:</strong> {rev.user?.name || 'Patron'} ({rev.user?.email})
                    </span>
                    <span>&bull;</span>
                    <span>
                      <strong>Jewelry Piece:</strong> {rev.product?.name || 'Product'}
                    </span>
                    <span>&bull;</span>
                    <span>{new Date(rev.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 w-full md:w-auto justify-end">
                  {rev.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(rev._id, 'approved')}
                      className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors"
                    >
                      Approve &amp; Publish
                    </button>
                  )}
                  {rev.status !== 'rejected' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(rev._id, 'rejected')}
                      className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors"
                    >
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="py-16 text-center text-xs text-[#7A4D27] bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9]">
              No reviews found matching status.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

