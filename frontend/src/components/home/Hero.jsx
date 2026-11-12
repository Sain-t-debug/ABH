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
                Elegance Piece, Just For You
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#5A3517] leading-[1.15] font-normal">
              Elegance in <br className="hidden sm:inline" />
              <span className="italic font-light text-[#C5A477]">Every Detail</span>
            </h1>

            <p className="text-base sm:text-lg text-[#7A4D27] leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
              Timeless pieces that add a touch of elegance to your everyday and special moments. Thoughtfully designed for enduring radiance.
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

          </div>

          {/* Right Column: Hero Visual Presentation */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative frame */}
              <div className="absolute -inset-1.5 sm:-inset-3 rounded-2xl border-2 border-[#C5A477]/40 -rotate-1 sm:-rotate-2 transform transition-transform group-hover:rotate-0 pointer-events-none" />

              {/* Main Lifestyle Image */}
              <Link
                to="/product/6af5d0d492b2657287d867e6"
                className="group block relative rounded-2xl overflow-hidden shadow-2xl bg-[#FFF9F1] border border-[#DCC8A9]"
              >
                <img
                  src="/images/products/dexcar-watch.jpg"
                  alt="DEXCAR Datejust Automatic Swiss Watch - Sold by ADORNE BY HEEBA"
                  className="w-full h-[440px] sm:h-[500px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                />

                {/* Floating badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#FFF9F1]/95 backdrop-blur-md p-3.5 rounded-xl border border-[#DCC8A9] shadow-lux flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A477] block">
                      Featured Masterpiece &bull; Swiss Made
                    </span>
                    <span className="font-serif text-sm font-semibold text-[#5A3517] group-hover:text-[#E98B50] transition-colors">
                      Dexcar Datejust Automatic Watch
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-sm text-[#E98B50] block">
                      ₦42,000
                    </span>
                    <span className="text-[10px] uppercase font-semibold text-[#5A3517] group-hover:text-[#E98B50] flex items-center justify-end gap-1">
                      Buy Now &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

