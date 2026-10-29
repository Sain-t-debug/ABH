import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from '../common/Icons';

export default function PromoCTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#FAF4ED] to-[#F7EBDD] border-b border-[#DCC8A9]/50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#FFF9F1] border border-[#C5A477]/50 shadow-sm text-xs uppercase tracking-[0.25em] font-semibold text-[#5A3517] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A477]" />
          <span>Elevate Your Everyday</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#5A3517] font-normal leading-tight mb-6">
          Adorn Yourself with <br />
          <span className="italic text-[#C5A477]">Unrivaled Grace</span>
        </h2>

        <p className="text-base sm:text-lg text-[#7A4D27] max-w-2xl mx-auto font-light leading-relaxed mb-8">
          Whether celebrating a momentous milestone or indulging in refined daily luxury, discover handcrafted pieces that resonate with your personal essence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-full">
          <Link
            to="/shop"
            className="w-full sm:w-auto px-5 sm:px-9 py-3.5 sm:py-4 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.2em] uppercase rounded shadow-lux transition-all duration-300 flex items-center justify-center gap-2 group text-center"
          >
            <span>EXPLORE THE COMPLETE BOUTIQUE</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0" />
          </Link>

          <Link
            to="/contact"
            className="w-full sm:w-auto px-5 sm:px-9 py-3.5 sm:py-4 bg-transparent hover:bg-[#FFF9F1] text-[#5A3517] border border-[#5A3517]/40 hover:border-[#5A3517] font-semibold text-[11px] sm:text-xs tracking-[0.12em] sm:tracking-[0.2em] uppercase rounded transition-all duration-300 text-center"
          >
            CONCIERGE INQUIRY
          </Link>
        </div>

        <p className="text-xs text-[#7A4D27]/80 tracking-wider uppercase mt-8">
          Seamless Direct Bank Transfer Verification &bull; Complimentary Gift Box &bull; Nationwide Dispatch
        </p>
      </div>
    </section>
  );
}

