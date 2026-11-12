import React from 'react';
import { Link } from 'react-router-dom';
import LotusLogo from '../common/LotusLogo';
import { Sparkles, ShieldCheck, Heart } from '../common/Icons';

export default function BrandStory() {
  return (
    <section className="py-20 md:py-28 bg-[#FAF4ED] border-b border-[#DCC8A9]/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-sm sm:max-w-md">
              <Link
                to="/product/6af5d0d492b2657287d867e8"
                className="group block relative rounded-2xl overflow-hidden shadow-lux border-2 border-[#DCC8A9] bg-[#FFF9F1]"
              >
                <img
                  src="/images/products/gold-jewelry-collection.jpg"
                  alt="Curated Gold Jewelry Suite - Sold by ADORNE BY HEEBA"
                  className="w-full h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </Link>

              {/* Overlapping Quote Card */}
              <div className="absolute -bottom-4 right-0 sm:-bottom-6 sm:-right-6 bg-[#FFF9F1] p-4 sm:p-5 rounded-xl border border-[#C5A477] shadow-xl max-w-[270px] sm:max-w-xs">
                <p className="font-serif italic text-sm text-[#5A3517] leading-relaxed">
                  “I hand-pick and sell only genuine, elegant luxury pieces so you can wear beauty with absolute confidence.”
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-[#DCC8A9]/50 pt-2">
                  <span className="text-[11px] font-bold text-[#E98B50] uppercase tracking-wider">Heeba</span>
                  <span className="text-[10px] text-[#7A4D27] uppercase tracking-widest">Founder &amp; Seller</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Story Column */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#C5A477]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Story </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#5A3517] font-normal leading-tight">
              A Little Elegance, <br />
              <span className="italic text-[#C5A477]">A Lot Of You</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#7A4D27] font-light leading-relaxed">
              <p>
                At <strong>ADORNE BY HEEBA</strong>, We believe that the right accessory does more than complete an outfit—it adds a little sparkle to the moments that make life beautiful.
              </p>

              <p>
                Our collection is thoughtfully curated for everyone who appreciates simplicity, elegance and timeless style. From everyday jewelry and statement pieces to wristwatches and bridal accessories, we bring you beautiful finds for every mood, occasion, and version of you.
              </p>

              <p>
                <strong>Because elegance isn't always about making a statement. Sometimes it is in the little details.</strong>
              </p>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-[#FFF9F1] rounded-lg border border-[#DCC8A9]/80 shadow-sm">
                <span className="font-serif text-base font-semibold text-[#5A3517] block mb-1">Radiance &amp; Luster</span>
                <span className="text-xs text-[#7A4D27] leading-snug block">Champagne gold luster and fine finishing designed for lasting elegance.</span>
              </div>
              <div className="p-4 bg-[#FFF9F1] rounded-lg border border-[#DCC8A9]/80 shadow-sm">
                <span className="font-serif text-base font-semibold text-[#5A3517] block mb-1">Ethical Sourcing</span>
                <span className="text-xs text-[#7A4D27] leading-snug block">Responsibly harvested freshwater pearls &amp; conflict-free stones.</span>
              </div>
              <div className="p-4 bg-[#FFF9F1] rounded-lg border border-[#DCC8A9]/80 shadow-sm">
                <span className="font-serif text-base font-semibold text-[#5A3517] block mb-1">White-Glove Care</span>
                <span className="text-xs text-[#7A4D27] leading-snug block">Personalized verification for every single bank transfer order.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

