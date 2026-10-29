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
          <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A477]">
            The House of Heeba
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#5A3517] font-normal">
            Where Everyday Grace Meets Enduring Brilliance
          </h1>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto" />
          <p className="text-sm text-[#7A4D27] leading-relaxed font-light">
            Founded with an unwavering passion for fine accessories that inspire effortless confidence. Every piece in our boutique is chosen to adorn you in your quiet mornings, powerful afternoons, and celebratory nights.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-6 sm:p-12 shadow-lux">
          <div className="rounded-xl overflow-hidden border border-[#DCC8A9]">
            <img
              src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80"
              alt="Jewelry Artistry"
              className="w-full h-80 object-cover"
            />
          </div>
          <div className="space-y-4 text-sm text-[#7A4D27] leading-relaxed font-light">
            <h2 className="font-serif text-2xl text-[#5A3517] font-normal">
              Artistry Designed for Tropical Longevity
            </h2>
            <p>
              Traditional plated jewelry often falls victim to humidity and sweat, turning dark or losing its luster within weeks. ADORNE BY HEEBA revolutionized this experience by utilizing advanced PVD (Physical Vapor Deposition) 18K gold coating on surgical-grade stainless steel.
            </p>
            <p>
              This state-of-the-art fusion creates jewelry that is 100% waterproof, sweat-proof, and tarnish-free, allowing our clients to wear their treasured pieces to the gym, the beach, or through Nigeria's tropical warmth with total peace of mind.
            </p>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-[#FFF9F1] p-6 rounded-xl border border-[#DCC8A9]">
            <div className="w-12 h-12 bg-[#F7EBDD] rounded-full flex items-center justify-center text-[#C5A477] mx-auto mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#5A3517] mb-2">Artisanal Curation</h3>
            <p className="text-xs text-[#7A4D27] leading-relaxed">
              Every ring setting, herringbone link, and freshwater pearl is individually inspected for flawless symmetry.
            </p>
          </div>

          <div className="bg-[#FFF9F1] p-6 rounded-xl border border-[#DCC8A9]">
            <div className="w-12 h-12 bg-[#F7EBDD] rounded-full flex items-center justify-center text-[#C5A477] mx-auto mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#5A3517] mb-2">Direct Trust Workflow</h3>
            <p className="text-xs text-[#7A4D27] leading-relaxed">
              We operate exclusively through verified offline bank transfers, providing personal concierge attention to every order.
            </p>
          </div>

          <div className="bg-[#FFF9F1] p-6 rounded-xl border border-[#DCC8A9]">
            <div className="w-12 h-12 bg-[#F7EBDD] rounded-full flex items-center justify-center text-[#C5A477] mx-auto mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#5A3517] mb-2">Thoughtful Packaging</h3>
            <p className="text-xs text-[#7A4D27] leading-relaxed">
              Each order arrives encased in our signature plush velvet gift box, ready to delight you or someone you cherish.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

