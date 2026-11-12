import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, PerfumeIcon } from '../common/Icons';

export default function PerfumeSection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#FFF9F1] border-b border-[#DCC8A9]/50 relative overflow-hidden max-w-full">
      {/* Background radial gold glow */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#C5A477]/10 blur-3xl pointer-events-none" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#E98B50]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Text & Features */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7EBDD] border border-[#C5A477]/50 text-[#5A3517] text-xs uppercase tracking-[0.25em] font-semibold">
              <PerfumeIcon className="w-3.5 h-3.5 text-[#C5A477]" />
              <span>Haute Parfumerie & Arabian Oud</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#5A3517] font-normal leading-tight">
              An Aura That <br />
              <span className="italic text-[#E98B50]">Lingers In Every Room</span>
            </h2>

            <div className="w-16 h-0.5 bg-[#C5A477]" />

            <p className="text-sm sm:text-base text-[#7A4D27] leading-relaxed font-light">
              Experience the ADORNE fragrance vault. Retailed by Heeba, we bring you 100% authentic Arabian perfumes from premier Middle Eastern perfumeries—featuring <strong>Mutheer by Arabiyat Prestige</strong> with delicate pear, caramel and floral amber, alongside <strong>Opulent Oud</strong> and <strong>Ishq Al Shuyukh Silver</strong> by <strong>Lattafa</strong> for intoxicating, day-to-night sillage.
            </p>

            {/* Benefit Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-[#FAF4ED] border border-[#DCC8A9] text-center">
                <p className="font-serif text-lg font-bold text-[#5A3517]">100%</p>
                <p className="text-[10px] uppercase tracking-wider text-[#C5A477] font-semibold">Authentic Brands</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF4ED] border border-[#DCC8A9] text-center">
                <p className="font-serif text-lg font-bold text-[#5A3517]">14+ Hrs</p>
                <p className="text-[10px] uppercase tracking-wider text-[#C5A477] font-semibold">Magnetic Sillage</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF4ED] border border-[#DCC8A9] text-center">
                <p className="font-serif text-lg font-bold text-[#5A3517]">Prestige</p>
                <p className="text-[10px] uppercase tracking-wider text-[#C5A477] font-semibold">Arabian Editions</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/shop?category=Perfumes"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#5A3517] hover:bg-[#43260F] text-[#F3CD97] text-xs uppercase tracking-[0.2em] font-semibold rounded-lg shadow-lux transition-all duration-300 group"
              >
                <span>Discover Fragrance Vault</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column: Imagery Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lux border border-[#DCC8A9] group">
                <img
                  src="/images/products/mutheer-perfume.jpg"
                  alt="Mutheer by Arabiyat Prestige Eau de Parfum"
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="bg-[#FAF4ED] p-4 rounded-xl border border-[#DCC8A9] text-center">
                <p className="font-serif text-base font-bold text-[#5A3517]">Mutheer &bull; Arabiyat</p>
                <p className="text-[10px] uppercase tracking-widest text-[#C5A477] font-medium">Pear, Amber &amp; Vanilla</p>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="bg-[#FAF4ED] p-4 rounded-xl border border-[#DCC8A9] text-center">
                <p className="font-serif text-base font-bold text-[#5A3517]">Opulent Oud &bull; Lattafa</p>
                <p className="text-[10px] uppercase tracking-widest text-[#C5A477] font-medium">Dark Woods &amp; Royal Amber</p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lux border border-[#DCC8A9] group">
                <img
                  src="/images/products/opulent-oud-perfume.jpg"
                  alt="Opulent Oud by Lattafa Eau de Parfum"
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
