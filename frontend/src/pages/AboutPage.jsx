import React from 'react';
import LotusLogo from '../components/common/LotusLogo';
import { Sparkles, ShieldCheck, Heart } from '../components/common/Icons';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF4ED] py-12 sm:py-20 border-b border-[#DCC8A9]/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <LotusLogo variant="stacked" size="lg" className="mx-auto" />
          
          <h1 className="font-serif text-3xl sm:text-5xl text-[#5A3517] font-normal">
            Where Everyday Grace Meets Enduring Brilliance
          </h1>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto" />
          <p className="text-sm text-[#7A4D27] leading-relaxed font-light">
            Founded with an unwavering passion for fine accessories and fragrances that inspire effortless confidence.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-12 shadow-lux">
          <div className="rounded-xl overflow-hidden border border-[#DCC8A9]">
            <img
              src="/images/products/gold-jewelry-collection.jpg"
              alt="Curated Gold Jewelry Suite - Sold by ADORNE BY HEEBA"
              className="w-full h-80 object-cover"
            />
          </div>
          <div className="space-y-4 text-sm text-[#7A4D27] leading-relaxed font-light">
            <h2 className="font-serif text-2xl text-[#5A3517] font-normal">
              Curated Elegance &amp; Timeless Grace
            </h2>
            <p>
              At ADORNE BY HEEBA, every piece is chosen with discerning taste to complement your personal style, whether dressing for boardroom elegance, memorable celebrations, or everyday beauty.
            </p>
            
          </div>
        </div>

        
      </div>
    </div>
  );
}

