import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from '../components/common/Icons';

export default function CollectionsPage() {
  const collections = [
    {
      title: 'Dexcar Datejust Automatic Swiss Watch',
      description: 'Authentic DEXCAR Swiss-Made Datejust watch featuring a pink mother-of-pearl dial, diamond indices, ruby-accented bezel, and two-tone jubilee bracelet. Includes official verification QR card and presentation box. Sold by ADORNE BY HEEBA.',
      image: '/images/products/dexcar-watch.jpg',
      link: '/shop?category=More+Accessories',
      tag: 'Swiss Timepiece',
      price: '₦42,000'
    },
    {
      title: 'Everyday Minimalist 18K Gold Suite',
      description: 'Complete 5-piece tarnish-resistant gold jewelry suite: round disc pendant necklace, golden orb studs, classic polished gold band, huggie hoops, and satellite beaded bracelet. 100% waterproof and hypoallergenic.',
      image: '/images/products/gold-jewelry-collection.jpg',
      link: '/shop?category=Necklaces',
      tag: '18K Gold Essentials',
      price: '₦48,000'
    },
    {
      title: 'Bridal Marquise Crystal Comb & Pearl Suite',
      description: 'Regal bridal set featuring a sparkling marquise crystal leaf hair vine comb, paired with a layered freshwater pearl choker, brilliant solitaire studs, and sleek 18K gold bangle for unforgettable wedding elegance.',
      image: '/images/products/bridal-comb-pearl-suite.jpg',
      link: '/shop?category=Bridal+Collection',
      tag: 'Haute Bridal Suite',
      price: '₦58,000'
    },
    {
      title: 'Spiral Pavé Crystal Pendant in Signature Gift Box',
      description: 'Mesmerizing spiral swirl pendant handset with shimmering pavé cubic zirconia crystals on an 18K gold chain, presented in an embossed cream gift box with a luxurious champagne satin bow.',
      image: '/images/products/spiral-pendant-necklace.jpg',
      link: '/shop?category=Necklaces',
      tag: 'Gifting Masterpiece',
      price: '₦25,000'
    },
    {
      title: 'Mutheer by Arabiyat Prestige (Eau de Parfum)',
      description: 'Genuine 100ml Eau de Parfum by Arabiyat Prestige. A captivating gourmand floral scent combining crisp pear, citrus zest, lush lilies, golden caramel, and Bourbon vanilla in an ornate collector bottle.',
      image: '/images/products/mutheer-perfume.jpg',
      link: '/shop?category=Perfumes',
      tag: 'Prestige Fragrance',
      price: '₦34,500'
    },
    {
      title: 'Opulent Oud & Ishq Al Shuyukh Silver by Lattafa',
      description: 'Authentic Middle Eastern prestige perfumes including Opulent Oud (dark Cambodian oud, warm amber and spices) and Ishq Al Shuyukh Silver (fresh bergamot, black pepper and pineapple with sculpted dagger flacon).',
      image: '/images/products/opulent-oud-perfume.jpg',
      link: '/shop?category=Perfumes',
      tag: 'Lattafa Arabian Oud',
      price: 'From ₦32,000'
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

                <div className="pt-4 border-t border-[#DCC8A9]/60 flex items-center justify-between">
                  <span className="font-semibold text-sm text-[#E98B50]">
                    {col.price}
                  </span>
                  <Link
                    to={col.link}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#5A3517] group-hover:text-[#E98B50] transition-colors"
                  >
                    <span>Shop Selection</span>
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

