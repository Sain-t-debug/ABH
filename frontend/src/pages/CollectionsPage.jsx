import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from '../components/common/Icons';

export default function CollectionsPage() {
  const collections = [
    {
      title: 'The Royal Bridal Sanctuary',
      description: 'Chokers, tiaras, and matching earring suites crafted with sparkling simulated diamonds for your once-in-a-lifetime walk down the aisle.',
      image: 'https://images.unsplash.com/photo-1543290954-bc6c73335685?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Bridal+Collection',
      tag: 'Haute Bridal'
    },
    {
      title: 'Everyday Parisian Essentials',
      description: 'Chunky croissant rings, lightweight hollow hoops, and flat liquid herringbone chains that elevate plain tees or bespoke tailoring.',
      image: 'https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Rings',
      tag: 'Everyday Minimalist'
    },
    {
      title: 'Freshwater Baroque Pearls',
      description: 'Grade-A Keshi cultured pearls paired with 18K gold paperclip links. Organic, lustrous, and timelessly modern.',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Earrings',
      tag: 'Natural Luster'
    },
    {
      title: 'Summer Pools & Tropical Anklets',
      description: '100% waterproof and sweat-resistant titanium gold anklets that never tarnish in salt water or tropical Lagos sunshine.',
      image: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Anklets',
      tag: 'Waterproof 18K'
    },
    {
      title: 'The Royal Fragrance & Oud Sanctuary',
      description: 'Artisanal Extrait de Parfum and Arabian Oud blends designed with 30% oil concentration to linger with enchanting magnetic sillage from dawn to dusk.',
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
      link: '/shop?category=Perfumes',
      tag: 'Haute Parfumerie'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-12 sm:py-20 border-b border-[#DCC8A9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold text-[#C5A477] mb-2">
            Thematic Showcases
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#5A3517] font-normal">
            Signature Collections
          </h1>
          <div className="w-16 h-0.5 bg-[#C5A477] mx-auto mt-4 mb-3" />
          <p className="text-sm text-[#7A4D27] font-light">
            Each curated series captures a distinct facet of modern feminine grace and timeless jewelry styling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((col, idx) => (
            <div
              key={idx}
              className="group bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] overflow-hidden shadow-lux hover:shadow-lux-hover transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#5A3517] text-[#F3CD97] text-[10px] uppercase font-bold tracking-widest rounded shadow-sm">
                  {col.tag}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#5A3517] group-hover:text-[#E98B50] transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#7A4D27] font-light leading-relaxed mt-2">
                    {col.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DCC8A9]/60">
                  <Link
                    to={col.link}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#5A3517] group-hover:text-[#E98B50] transition-colors"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

