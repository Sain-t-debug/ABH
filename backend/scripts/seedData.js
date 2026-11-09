import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Product, { slugify } from '../models/Product.js';
import User from '../models/User.js';
import Review from '../models/Review.js';
import StoreSetting from '../models/StoreSetting.js';
import { connectDB, disconnectDB } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const sampleProducts = [
  // RINGS
  {
    name: 'Aurelia Emerald Cut Solitaire Ring',
    category: 'Rings',
    price: 38500,
    discountPrice: 34500,
    stock: 14,
    materials: ['18K PVD Gold Plating', 'Hypoallergenic 316L Stainless Steel', 'Emerald-cut AAAAA Cubic Zirconia'],
    sizes: ['US 6', 'US 7', 'US 8', 'US 9'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: false,
    description: 'An iconic statement ring inspired by vintage French aristocracy. Features a brilliant emerald-cut cubic zirconia centerpiece held by four delicate prongs on a lustrous champagne-gold band.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
        alt: 'Aurelia Emerald Cut Solitaire Ring',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
        alt: 'Aurelia Ring side angle',
        isPrimary: false
      }
    ]
  },
  {
    name: 'Dôme Croissant Sculptural Ring',
    category: 'Rings',
    price: 26000,
    discountPrice: 0,
    stock: 18,
    materials: ['18K Thick Gold PVD Coating', 'Tarnish-free Stainless Steel'],
    sizes: ['US 6', 'US 7', 'US 8'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: false,
    description: 'A timeless Parisian staple with organic ribbed ridges that catch the golden afternoon light effortlessly. Waterproof and tarnish-resistant for all-day luxury.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=800&q=80',
        alt: 'Dôme Croissant Sculptural Ring',
        isPrimary: true
      }
    ]
  },
  {
    name: 'Eternal Pavé Band',
    category: 'Rings',
    price: 29500,
    discountPrice: 0,
    stock: 8,
    materials: ['18K Gold Plated', 'Micro-pavé Zirconia crystals'],
    sizes: ['US 6', 'US 7', 'US 8'],
    isFeatured: false,
    isNewArrival: true,
    isBridal: true,
    description: 'Delicate eternity band set with radiant micro-pavé zirconia crystals. Wear alone for understated luxury or stack with statement pieces.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80',
        alt: 'Eternal Pavé Band Ring',
        isPrimary: true
      }
    ]
  },

  // EARRINGS
  {
    name: 'Cleo Textured Chunky Hoops',
    category: 'Earrings',
    price: 32000,
    discountPrice: 28000,
    stock: 22,
    materials: ['18K Yellow Gold Plating', 'Lightweight Hollow Stainless Steel Core'],
    sizes: ['25mm Diameter'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: false,
    description: 'The definitive gold hoop every woman deserves. Feather-light for all-day comfort with a rich, molten textured finish inspired by North African goldsmithing.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
        alt: 'Cleo Textured Chunky Hoops',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80',
        alt: 'Cleo Hoops close-up',
        isPrimary: false
      }
    ]
  },
  {
    name: 'Baroque Keshi Pearl Drops',
    category: 'Earrings',
    price: 45000,
    discountPrice: 0,
    stock: 9,
    materials: ['Natural Grade-A Freshwater Keshi Pearls', '18K Solid Gold-filled Posts'],
    sizes: ['38mm Total Drop'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: true,
    description: 'Each natural Keshi baroque pearl is uniquely formed by nature, meaning no two pairs are identical. Suspended from hand-hammered gold droplets.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
        alt: 'Baroque Pearl Drop Earrings',
        isPrimary: true
      }
    ]
  },
  {
    name: 'Celestial Starburst Huggies',
    category: 'Earrings',
    price: 24500,
    discountPrice: 0,
    stock: 15,
    materials: ['18K Champagne Gold Plating', 'Cubic Zirconia Star Accents'],
    sizes: ['14mm Huggie'],
    isFeatured: false,
    isNewArrival: true,
    isBridal: false,
    description: 'Dainty huggies featuring dangling cosmic starburst charms with twinkling micro-stones that sway gracefully with every turn.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80',
        alt: 'Celestial Starburst Huggies',
        isPrimary: true
      }
    ]
  },

  // NECKLACES
  {
    name: 'L’Amour Herringbone Liquid Gold Choker',
    category: 'Necklaces',
    price: 42000,
    discountPrice: 38000,
    stock: 12,
    materials: ['18K PVD Mirror-polished Gold', 'Anti-kink Italian Crafting'],
    sizes: ['40cm + 5cm Extender'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: false,
    description: 'Drapes against the collarbone like liquid gold. Perfectly flat woven links reflect ambient lighting with exceptional brilliance.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
        alt: 'Herringbone Liquid Gold Choker',
        isPrimary: true
      }
    ]
  },
  {
    name: 'Heeba Signature Lotus Medallion Necklace',
    category: 'Necklaces',
    price: 48000,
    discountPrice: 0,
    stock: 16,
    materials: ['18K Champagne Gold Plated', 'Embossed Lotus Intaglio', 'Satin-finish Chain'],
    sizes: ['45cm Length'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: false,
    description: 'Our house emblem captured in an heirloom medallion. Symbolizing rebirth, grace, and unshakable beauty, engraved with fine artisanal precision.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
        alt: 'Heeba Lotus Medallion Necklace',
        isPrimary: true
      }
    ]
  },
  {
    name: 'Riviera Shimmering Tennis Choker',
    category: 'Necklaces',
    price: 68000,
    discountPrice: 59000,
    stock: 6,
    materials: ['3mm Brilliant-cut Zirconia', '18K White/Champagne Gold PVD', 'Safety Clasp'],
    sizes: ['38cm Collar'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: true,
    description: 'A showstopping cascade of continuous prong-set simulated diamonds that illuminate the neckline with unforgettable radiance.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1611591475870-07bfdb0cf83b?auto=format&fit=crop&w=800&q=80',
        alt: 'Riviera Shimmering Tennis Choker',
        isPrimary: true
      }
    ]
  },

  // BRACELETS
  {
    name: 'Sofia Textured Oval Bangle',
    category: 'Bracelets',
    price: 36000,
    discountPrice: 0,
    stock: 19,
    materials: ['18K Heavy Gold Vermeil', 'Spring Hinge Closure'],
    sizes: ['Small (16cm)', 'Medium (18cm)'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: false,
    description: 'Sculptural elegance at its finest. An oval contour designed to rest naturally against the wrist, finished with a subtle hammer-chiseled texture.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1611591475879-1e30a51be8c5?auto=format&fit=crop&w=800&q=80',
        alt: 'Sofia Textured Oval Bangle',
        isPrimary: true
      }
    ]
  },
  {
    name: 'Lumina Freshwater Pearl Chain Bracelet',
    category: 'Bracelets',
    price: 34000,
    discountPrice: 29500,
    stock: 11,
    materials: ['AAA Luster Button Pearls', '18K Gold Plated Paperclip Links'],
    sizes: ['17cm + 3cm Extender'],
    isFeatured: false,
    isNewArrival: true,
    isBridal: true,
    description: 'Classic meets contemporary: alternating organic freshwater pearls and sleek gold paperclip links create an effortlessly modern wrist stack.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
        alt: 'Pearl and Gold Chain Bracelet',
        isPrimary: true
      }
    ]
  },

  // ANKLETS
  {
    name: 'Casablanca Figaro Summer Anklet',
    category: 'Anklets',
    price: 22000,
    discountPrice: 0,
    stock: 25,
    materials: ['Waterproof 18K PVD Gold', 'Anti-fade Titanium Steel'],
    sizes: ['22cm + 5cm Extender'],
    isFeatured: false,
    isNewArrival: false,
    isBridal: false,
    description: 'An essential warm-weather adornment. Waterproof and sunscreen-safe so you can wear it poolside or through tropical Lagos breezes without fear of fading.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80',
        alt: 'Casablanca Figaro Anklet',
        isPrimary: true
      }
    ]
  },
  {
    name: 'Soleil Dainty Gold Coin Anklet',
    category: 'Anklets',
    price: 24500,
    discountPrice: 21000,
    stock: 14,
    materials: ['18K Champagne Gold Plating', 'Polished Mini Disc Charms'],
    sizes: ['21cm + 4cm Extender'],
    isFeatured: false,
    isNewArrival: true,
    isBridal: false,
    description: 'Adorned with five shimmering mini coins that catch the sunlight with every graceful step.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80',
        alt: 'Soleil Gold Coin Anklet',
        isPrimary: true
      }
    ]
  },

  // BRIDAL COLLECTION
  {
    name: 'Noor Royal Bridal Choker & Earring Suite',
    category: 'Bridal Collection',
    price: 135000,
    discountPrice: 120000,
    stock: 5,
    materials: ['High-Grade Platinum/Gold Electroplate', 'Baguette & Teardrop Zirconia', 'Cushion Cut Stones'],
    sizes: ['Adjustable Royal Choker + 50mm Drop Earrings'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: true,
    description: 'Crafted for the unforgettable bride. Intricately handset with premium teardrop simulated diamonds that deliver breathless luxury for traditional and white wedding ceremonies.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1543290954-bc6c73335685?auto=format&fit=crop&w=800&q=80',
        alt: 'Noor Royal Bridal Choker & Earring Suite',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
        alt: 'Bridal suite detail',
        isPrimary: false
      }
    ]
  },
  {
    name: 'Imperial Pearl & Crystal Bridal Tiara Comb',
    category: 'Bridal Collection',
    price: 55000,
    discountPrice: 0,
    stock: 7,
    materials: ['Ivory Cultured Pearls', 'Faceted Crystal Leaves', 'Gold Wire Hand-weaving'],
    sizes: ['One Size Fits All'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: true,
    description: 'An ethereal crown accent designed to weave gracefully into bridal updos, romantic waves, or traditional gele styling.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
        alt: 'Imperial Pearl Bridal Hair Comb',
        isPrimary: true
      }
    ]
  },

  // PERFUMES & HAUTE FRAGRANCES
  {
    name: 'Sultana Rose & Pure White Oud Extrait de Parfum',
    category: 'Perfumes',
    price: 45000,
    discountPrice: 39500,
    stock: 20,
    materials: ['Natural Essential Oils', 'French Damask Rose', 'Aged Cambodian White Oud', 'Crystal Glass Flacon'],
    sizes: ['50ml Extrait', '100ml Extrait'],
    isFeatured: true,
    isNewArrival: true,
    isBridal: true,
    description: 'An intoxicating, regal symphony of velvety Damascus roses steeped in warm Cambodian white oud, delicate vanilla bean, and sheer white amber. High oil concentration (30%) delivers over 14 hours of magnetic sillage.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
        alt: 'Sultana Rose & White Oud Luxury Perfume',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
        alt: 'Sultana Rose Perfume Flacon',
        isPrimary: false
      }
    ]
  },
  {
    name: 'Smoked Amber & Cashmere Vanilla Elixir',
    category: 'Perfumes',
    price: 42000,
    discountPrice: 0,
    stock: 15,
    materials: ['Artisanal Fragrance Oil', 'Madagascar Vanilla Pods', 'Smoked Golden Amber', 'Gold Atomizer'],
    sizes: ['50ml Extrait', '100ml Extrait'],
    isFeatured: true,
    isNewArrival: false,
    isBridal: false,
    description: 'Sensual warmth captured in glass. Opens with spiced bergamot, melts into creamy bourbon vanilla and smoked golden amber, resting on a base of cashmere musk and cedarwood.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80',
        alt: 'Smoked Amber & Cashmere Vanilla Perfume',
        isPrimary: true
      }
    ]
  },
  {
    name: 'Oud Nectar & Golden Honey Mist',
    category: 'Perfumes',
    price: 36000,
    discountPrice: 32000,
    stock: 25,
    materials: ['Pure Perfumer Alcohol Base', 'Wildflower Honey', 'Agarwood Resin', 'Faceted Glass Flacon'],
    sizes: ['50ml Extrait'],
    isFeatured: false,
    isNewArrival: true,
    isBridal: false,
    description: 'Sun-drenched honey meets the mysterious depths of Arabian agarwood. A rich, gourmand fragrance that leaves an opulent trail wherever you step.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80',
        alt: 'Oud Nectar & Golden Honey Perfume',
        isPrimary: true
      }
    ]
  },

  // MORE ACCESSORIES
  {
    name: 'Signature Velvet Jewelry Travel Case',
    category: 'More Accessories',
    price: 21500,
    discountPrice: 18500,
    stock: 30,
    materials: ['Plush Warm-Ivory Velvet', 'Champagne Gold Zipper', 'Anti-tarnish Microfiber Lining'],
    sizes: ['10cm x 10cm x 5cm'],
    isFeatured: false,
    isNewArrival: false,
    isBridal: false,
    description: 'Keep your cherished ADORNE pieces protected whether on weekend getaways or organized on your vanity. Features dedicated ring rolls, earring partitions, and necklace hooks.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
        alt: 'Velvet Jewelry Travel Case',
        isPrimary: true
      }
    ]
  }
];

const seedData = async () => {
  try {
    console.log('--- ADORNE BY HEEBA: Database Seeding ---');

    // Seeding an ephemeral in-memory database is pointless: the running API
    // uses a different instance, so the data would vanish immediately.
    await connectDB({ allowMemoryFallback: false });

    // 1. Seed or Update Store Settings
    await StoreSetting.deleteMany({});
    const storeSettings = await StoreSetting.create({
      storeName: 'ADORNE BY HEEBA',
      tagline: 'Elegant Accessories for Every You',
      supportingText: 'Timeless pieces that add a touch of elegance to your everyday and special moments.',
      contactEmail: 'concierge@adornebyheeba.com',
      contactPhone: '+234 (0) 812 345 6789',
      address: 'Victoria Island Boutique, Lagos, Nigeria',
      offlinePaymentConfig: {
        bankName: 'Guaranty Trust Bank (GTBank)',
        accountNumber: '0123456789',
        accountName: 'ADORNE BY HEEBA ENTERPRISES',
        instructions:
          'Please complete a direct bank transfer using your generated Order Reference (e.g. ABH-XXXXXX) as the payment description/memo. Our concierge team reviews bank incoming transfers hourly and will immediately approve your order upon receipt.'
      },
      announcementBar: '✨ Complimentary Luxury Gift Box & Polishing Cloth with Every Order | Nationwide Express Dispatch',
      standardShippingFee: 2500,
      freeShippingThreshold: 100000
    });
    console.log('✓ Store settings & offline payment config seeded');

    // 2. Clear & Seed Products
    await Product.deleteMany({});

    // insertMany() does not run the document pre('save') hook, so generate
    // slug and SKU explicitly (otherwise seeded products have neither).
    const productsToInsert = sampleProducts.map((product, index) => ({
      ...product,
      slug: slugify(product.name),
      sku: `ABH-${String(index + 1).padStart(3, '0')}`
    }));

    const insertedProducts = await Product.insertMany(productsToInsert);
    console.log(`✓ Seeded ${insertedProducts.length} premium jewelry products`);

    // 3. Seed Authorized Seller Account
    const sellerEmail = process.env.SELLER_EMAIL || 'heeba@adornebyheeba.com';
    let seller = await User.findOne({ email: sellerEmail.toLowerCase() });
    if (!seller) {
      seller = await User.create({
        name: 'Heeba (Store Owner)',
        email: sellerEmail.toLowerCase(),
        password: process.env.SELLER_PASSWORD || 'HeebaJewelry2026!',
        role: 'seller',
        phone: '+234 812 345 6789',
        shippingAddress: {
          street: 'Victoria Island Boutique',
          city: 'Lagos',
          state: 'Lagos',
          country: 'Nigeria'
        }
      });
      console.log(`✓ Created authorized seller account: ${sellerEmail}`);
    } else {
      seller.role = 'seller';
      await seller.save();
      console.log(`✓ Confirmed authorized seller account: ${sellerEmail}`);
    }

    // 4. Seed Demo Customer Account
    const customerEmail = 'customer@example.com';
    let customer = await User.findOne({ email: customerEmail });
    if (!customer) {
      customer = await User.create({
        name: 'Amina Al-Mansoor',
        email: customerEmail,
        password: 'CustomerPass123!',
        role: 'customer',
        phone: '+234 809 111 2233',
        shippingAddress: {
          street: '14 Admiralty Way, Lekki Phase 1',
          city: 'Lekki',
          state: 'Lagos',
          country: 'Nigeria'
        }
      });
      console.log(`✓ Created demo customer account: ${customerEmail}`);
    }

    // 5. Seed Approved Customer Reviews
    await Review.deleteMany({});
    const reviewsData = [
      {
        product: insertedProducts[0]._id, // Aurelia Solitaire
        user: customer._id,
        rating: 5,
        title: 'Breathtaking brilliance and weight!',
        comment: 'I wore this to a wedding reception in Ikoyi and received endless compliments. The gold finish looks identical to solid 18K gold and the stone clarity is unreal.',
        status: 'approved'
      },
      {
        product: insertedProducts[3]._id, // Cleo Hoops
        user: customer._id,
        rating: 5,
        title: 'Perfect everyday luxury',
        comment: 'So lightweight that I forget I am wearing them, but so bold that they elevate even a plain white linen shirt. The packaging was stunning as well.',
        status: 'approved'
      },
      {
        product: insertedProducts[6]._id, // Herringbone choker
        user: customer._id,
        rating: 5,
        title: 'Smooth as silk on the skin',
        comment: 'Zero kinking or hair-pulling. The bank transfer checkout process was straightforward and Heeba verified my payment within 15 minutes of sending receipt.',
        status: 'approved'
      },
      {
        product: insertedProducts[13]._id, // Noor bridal suite
        user: customer._id,
        rating: 5,
        title: 'Made my bridal entrance unforgettable',
        comment: 'Words cannot describe how majestic this suite looked under banquet hall chandeliers. Worth every single Naira. Truly bespoke craftsmanship!',
        status: 'approved'
      }
    ];

    await Review.insertMany(reviewsData);
    console.log(`✓ Seeded approved verified customer reviews`);

    // Recalculate average ratings
    for (const prod of insertedProducts) {
      await Review.calcAverageRatings(prod._id);
    }

    console.log('✓ Seeding complete. All models populated successfully.');
    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();

