import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, HeartHandshake } from '../common/Icons';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7EBDD] py-12 md:py-20 lg:py-28 border-b border-[#DCC8A9]/50">
      {/* Decorative luxury gradient backdrop */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#C5A477]/40 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F1] border border-[#C5A477]/50 shadow-sm">
              <Sparkles className="w-4 h-4 text-[#C5A477]" />
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#5A3517]">
                New Haute Bijouterie Collection
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#5A3517] leading-[1.15] font-normal">
              Elegance in <br className="hidden sm:inline" />
              <span className="italic font-light text-[#C5A477]">Every Detail</span>
            </h1>

            <p className="text-base sm:text-lg text-[#7A4D27] leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              Timeless pieces that add a touch of elegance to your everyday and special moments. Thoughtfully designed with waterproof 18K gold finishes for enduring radiance.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/shop"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded shadow-md transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>SHOP COLLECTION</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/shop?category=Bridal+Collection"
                className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-[#FFF9F1] text-[#5A3517] border border-[#5A3517]/40 hover:border-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded transition-all duration-300 text-center"
              >
                EXPLORE BRIDAL
              </Link>
            </div>

            {/* Trust highlights */}
            <div className="pt-8 border-t border-[#DCC8A9]/60 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#5A3517] font-bold">18K</p>
                <p className="text-[11px] text-[#7A4D27] tracking-wider uppercase">Heavy PVD Gold</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#5A3517] font-bold">100%</p>
                <p className="text-[11px] text-[#7A4D27] tracking-wider uppercase">Tarnish-Resistant</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#5A3517] font-bold">₦0</p>
                <p className="text-[11px] text-[#7A4D27] tracking-wider uppercase">Free Lagos &gt; ₦100k</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Presentation */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative frame */}
              <div className="absolute -inset-1.5 sm:-inset-3 rounded-2xl border-2 border-[#C5A477]/40 -rotate-1 sm:-rotate-2 transform transition-transform group-hover:rotate-0 pointer-events-none" />

              {/* Main Lifestyle Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#FFF9F1] border border-[#DCC8A9]">
                <img
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
                  alt="ADORNE BY HEEBA Fine Jewelry Model"
                  className="w-full h-[440px] sm:h-[500px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />

                {/* Floating badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#FFF9F1]/95 backdrop-blur-md p-3.5 rounded-xl border border-[#DCC8A9] shadow-lux flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A477] block">
                      Featured Masterpiece
                    </span>
                    <span className="font-serif text-sm font-semibold text-[#5A3517]">
                      L’Amour Herringbone Choker
                    </span>
                  </div>
                  <span className="font-semibold text-sm text-[#E98B50]">
                    ₦38,000
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

