import React, { useState, useEffect } from 'react';
import { Star, ShieldCheck, Sparkles } from '../common/Icons';
import api from '../../services/api';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await api.getFeaturedReviews();
        if (res.success && res.reviews) {
          setReviews(res.reviews);
        }
      } catch (err) {
        console.warn('Failed to load featured reviews:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <section className="py-20 md:py-28 bg-[#FFF9F1] border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A477]" />
            <span>Words of Praise</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal">
            Loved by Our Patrons
          </h2>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto mt-4 mb-3" />
          <p className="text-sm text-[#7A4D27] font-light">
            Genuine experiences from clients who wear ADORNE BY HEEBA pieces for daily elegance and grand celebrations.
          </p>
        </div>

        {/* Reviews Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="p-6 bg-[#FAF4ED] rounded-xl border border-[#DCC8A9] animate-pulse">
                <div className="h-4 bg-[#F7EBDD] rounded w-1/3 mb-4" />
                <div className="h-4 bg-[#F7EBDD] rounded w-full mb-2" />
                <div className="h-4 bg-[#F7EBDD] rounded w-4/5" />
              </div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {reviews.map((rev) => (
              <div
                key={rev._id}
                className="p-6 sm:p-8 bg-[#FAF4ED] rounded-xl border border-[#DCC8A9] shadow-lux hover:shadow-lux-hover transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Stars */}
                  <div className="flex items-center gap-1 text-[#E98B50] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        fill={i < rev.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>

                  <h4 className="font-serif text-base font-semibold text-[#5A3517] mb-2">
                    “{rev.title}”
                  </h4>

                  <p className="text-xs sm:text-sm text-[#7A4D27] leading-relaxed italic font-light mb-6">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="border-t border-[#DCC8A9]/60 pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#5A3517]">
                      {rev.user?.name || 'Verified Customer'}
                    </p>
                    {rev.product?.name && (
                      <p className="text-[10px] text-[#C5A477] uppercase tracking-wider truncate max-w-[180px]">
                        {rev.product.name}
                      </p>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded">
                    <ShieldCheck className="w-3 h-3 text-emerald-700" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-[#FAF4ED] rounded-xl border border-[#DCC8A9]">
            <p className="text-sm text-[#7A4D27]">Customer reviews are being verified by Their Adorne Experience.</p>
          </div>
        )}
      </div>
    </section>
  );
}

