import React from 'react';
import { Link } from 'react-router-dom';
import {
  RingIcon,
  EarringsIcon,
  NecklaceIcon,
  BraceletIcon,
  AnkletIcon,
  BridalIcon,
  AccessoriesIcon,
  PerfumeIcon,
  ArrowRight
} from '../common/Icons';

export default function Categories() {
  const categoryItems = [
    {
      name: 'Rings',
      tagline: 'Solitaires & Pavé Bands',
      icon: RingIcon,
      path: '/shop?category=Rings'
    },
    {
      name: 'Earrings',
      tagline: 'Chunky Hoops & Pearl Drops',
      icon: EarringsIcon,
      path: '/shop?category=Earrings'
    },
    {
      name: 'Necklaces',
      tagline: 'Liquid Chains & Medallions',
      icon: NecklaceIcon,
      path: '/shop?category=Necklaces'
    },
    {
      name: 'Bracelets',
      tagline: 'Sculptural Bangles & Cuffs',
      icon: BraceletIcon,
      path: '/shop?category=Bracelets'
    },
    {
      name: 'Anklets',
      tagline: 'Waterproof Summer Accents',
      icon: AnkletIcon,
      path: '/shop?category=Anklets'
    },
    {
      name: 'Bridal Collection',
      tagline: 'Tiaras, Chokers & Suites',
      icon: BridalIcon,
      path: '/shop?category=Bridal+Collection',
      badge: 'Royal'
    },
    {
      name: 'Perfumes',
      tagline: 'Artisanal Scents & Extrait',
      icon: PerfumeIcon,
      path: '/shop?category=Perfumes',
      badge: 'Haute'
    },
    {
      name: 'More Accessories',
      tagline: 'Travel Cases & Organizers',
      icon: AccessoriesIcon,
      path: '/shop?category=More+Accessories'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FAF4ED] border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A477] mb-2">
            Curated Categories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#5A3517] font-normal">
            Adorn by Category
          </h2>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto mt-4 mb-3" />
          <p className="text-sm text-[#7A4D27] font-light">
            Explore our handcrafted collections crafted for every occasion, from subtle daily accents to showstopping bridal suites.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categoryItems.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={cat.path}
                className="group relative p-5 sm:p-6 rounded-xl border transition-all duration-300 flex flex-col items-center text-center bg-[#FFF9F1] border-[#DCC8A9] hover:border-[#C5A477] hover:shadow-lux"
              >
                {/* Badge if present */}
                {cat.badge && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-widest bg-[#5A3517] text-[#F3CD97]">
                    {cat.badge}
                  </span>
                )}

                {/* Decorative corner accent */}
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#C5A477]/40 group-hover:bg-[#E98B50] transition-colors" />

                {/* Icon Container */}
                <div className="w-16 h-16 rounded-full bg-[#F7EBDD] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 shadow-inner">
                  <Icon className="w-9 h-9" />
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#5A3517] mb-1 group-hover:text-[#E98B50] transition-colors">
                  {cat.name}
                </h3>

                <p className="text-xs text-[#7A4D27] mb-3 font-light">
                  {cat.tagline}
                </p>

                <span className="text-[11px] uppercase tracking-widest font-semibold text-[#C5A477] group-hover:text-[#5A3517] inline-flex items-center gap-1 mt-auto">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

