import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Diamond } from '../common/Icons';

export default function BridalSection() {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-[#5A3517] text-[#FAF4ED] relative overflow-hidden max-w-full">
      {/* Subtle gold background motifs */}
      <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-[#C5A477]/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-96 h-96 rounded-full bg-[#E98B50]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Images collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden shadow-2xl border border-[#C5A477]/30">
                <img
                  src="https://images.unsplash.com/photo-1543290954-bc6c73335685?auto=format&fit=crop&w=800&q=80"
                  alt="Royal Bridal Choker"
                  className="w-full h-64 sm:h-72 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-[#3D230E] p-4 rounded-xl border border-[#C5A477]/30 text-center">
                <p className="font-serif text-2xl font-bold text-[#F3CD97]">Bespoke</p>
                <p className="text-xs uppercase tracking-widest text-[#C5A477]">Bridal Suites</p>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="bg-[#3D230E] p-4 rounded-xl border border-[#C5A477]/30 text-center">
                <p className="font-serif text-2xl font-bold text-[#F3CD97]">AAAAA</p>
                <p className="text-xs uppercase tracking-widest text-[#C5A477]">Simulated Diamonds</p>
              </div>
              <div className="rounded-xl overflow-hidden shadow-2xl border border-[#C5A477]/30">
                <img
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80"
                  alt="Bridal Pearl Comb"
                  className="w-full h-64 sm:h-72 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Bridal Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3D230E] border border-[#C5A477]/40 text-[#F3CD97] text-xs uppercase tracking-[0.25em] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#F3CD97]" />
              <span>For Your Most Cherished Day</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF4ED] font-normal leading-tight">
              The Adorne <br />
              <span className="italic text-[#F3CD97]">Bridal Sanctuary</span>
            </h2>

            <p className="text-sm sm:text-base text-[#FAF4ED]/80 leading-relaxed font-light">
              Celebrate your milestone moment with jewelry that commands unforgettable admiration. Designed for traditional royal weddings, registry vows, and grand receptions, our bridal suites blend sparkling brilliance with lightweight, comfortable wear.
            </p>

            <ul className="space-y-3 text-sm text-[#FAF4ED]/90 pt-2">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F3CD97]" />
                <span>Hand-set cushion and teardrop cubic zirconia cuts</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F3CD97]" />
                <span>Natural grade-A freshwater baroque pearl accents</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F3CD97]" />
                <span>Dedicated bridal concierge consultation &amp; custom sizing</span>
              </li>
            </ul>

            <div className="pt-4">
              <Link
                to="/shop?category=Bridal+Collection"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded shadow-lux transition-all"
              >
                <span>EXPLORE BRIDAL SUITES</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

