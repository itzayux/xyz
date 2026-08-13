export interface GalleryItem {
  id: string;
  title: string;
  category: 'necklaces' | 'rings' | 'earrings' | 'bangles' | 'bridal' | 'antique';
  categoryLabel: string;
  description: string;
  materials: string;
  imageUrl: string;
  featured?: boolean;
}

export interface CollectionItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  itemCount: string;
  imageUrl: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  ownerName: string;
  ownerRole: string;
  ownerBio: string;
  ownerPhilosophy: string;
  ownerImage: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  cityArea: string;
  mapsLocation: string;
  openingHours: string;
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
    pinterest: string;
  };
}

export const BUSINESS_INFO: BusinessInfo = {
  name: 'XYZ',
  tagline: 'Timeless Elegance & Handcrafted Luxury Jewellery',
  ownerName: 'XYZ',
  ownerRole: 'Master Artisan & Founder, XYZ',
  ownerBio: 'With decades of passion for fine gemology and goldsmithing, XYZ established XYZ with a vision to marry ancestral craftsmanship with contemporary design. Every piece curated under XYZ\'s guidance represents purity, artistic perfection, and timeless value.',
  ownerPhilosophy: 'Jewellery is not merely an ornament; it is an intimate expression of life\'s most cherished milestones, passed down as a legacy of trust.',
  ownerImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80',
  phone: 'XYZ',
  whatsapp: 'XYZ',
  email: 'XYZ',
  address: 'XYZ',
  cityArea: 'XYZ',
  mapsLocation: 'XYZ',
  openingHours: 'XYZ',
  socials: {
    instagram: 'XYZ',
    facebook: 'XYZ',
    youtube: 'XYZ',
    pinterest: 'XYZ',
  },
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'XYZ Royal Kundan Choker',
    category: 'necklaces',
    categoryLabel: 'Necklaces & Chokers',
    description: 'Handcrafted 22K gold necklace intricately studded with uncut diamonds and emerald drops.',
    materials: '22K Gold, Uncut Diamonds, Natural Emeralds',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'g2',
    title: 'XYZ Solitaire Diamond Ring',
    category: 'rings',
    categoryLabel: 'Rings & Solitaires',
    description: 'Brilliant cut solitaire diamond mounted on an 18K white gold band with micro-pave detailing.',
    materials: '18K White Gold, VVS1 Certified Solitaire',
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'g3',
    title: 'XYZ Heritage Gold Bangles',
    category: 'bangles',
    categoryLabel: 'Bangles & Bracelets',
    description: 'Traditional filigree gold bangles engraved with floral motifs and ruby gemstone accents.',
    materials: '22K Pure Gold, Ruby Accents',
    imageUrl: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'g4',
    title: 'XYZ Empress Emerald Earrings',
    category: 'earrings',
    categoryLabel: 'Earrings & Jhumkas',
    description: 'Chandelier drop earrings adorned with pear-cut emeralds and sparkling diamond clusters.',
    materials: '18K Yellow Gold, Zambian Emeralds, Diamonds',
    imageUrl: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'g5',
    title: 'XYZ Grand Bridal Set',
    category: 'bridal',
    categoryLabel: 'Bridal Jewellery',
    description: 'Complete multi-tier bridal trousseau including necklace, earrings, matha patti, and nath.',
    materials: '22K Gold, Polki Diamonds, Pearl Drops',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'g6',
    title: 'XYZ Antique Temple Necklace',
    category: 'antique',
    categoryLabel: 'Antique & Vintage',
    description: 'Nakka-work antique gold necklace depicting classic heritage motifs in matte gold finish.',
    materials: '22K Antique Finish Gold',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    id: 'g7',
    title: 'XYZ Diamond Tennis Bracelet',
    category: 'bangles',
    categoryLabel: 'Bangles & Bracelets',
    description: 'Classic line bracelet featuring perfectly matched round brilliant diamonds in platinum settings.',
    materials: 'Platinum, EF VVS Diamonds',
    imageUrl: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'g8',
    title: 'XYZ Sapphire Halo Ring',
    category: 'rings',
    categoryLabel: 'Rings & Solitaires',
    description: 'Oval royal blue sapphire enclosed in a diamond halo setting on a tapered gold band.',
    materials: '18K Gold, Ceylon Royal Blue Sapphire, Diamonds',
    imageUrl: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'g9',
    title: 'XYZ Pearl & Diamond Pendant',
    category: 'necklaces',
    categoryLabel: 'Necklaces & Chokers',
    description: 'Lustrous South Sea pearl suspended from a diamond-encrusted motif on a delicate gold chain.',
    materials: '18K Yellow Gold, South Sea Pearl, Diamonds',
    imageUrl: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=1200&q=80',
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'c1',
    name: 'XYZ Royal Bridal Collection',
    subtitle: 'Heirloom Trousseau Pieces',
    description: 'Opulent bridal creations crafted for life’s grandest moments, featuring certified gemstones and regal polki artistry.',
    itemCount: '24+ Exclusive Designs',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'c2',
    name: 'XYZ Solitaire & Diamond Reserve',
    subtitle: 'Brilliance Redefined',
    description: 'Hand-selected certified solitaires set in platinum and 18K gold, reflecting unmatched purity and modern elegance.',
    itemCount: '18+ Certified Rings & Sets',
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'c3',
    name: 'XYZ Heritage Antique Gold',
    subtitle: 'Ancestral Gold Craftsmanship',
    description: 'Hand-engraved temple and antique gold ornaments carrying stories of ancient goldsmith traditions.',
    itemCount: '30+ Masterpieces',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'c4',
    name: 'XYZ Everyday Grace',
    subtitle: 'Subtle Modern Luxury',
    description: 'Minimalist gold chains, diamond studs, and stackable rings designed for effortless daily sophistication.',
    itemCount: '40+ Contemporary Items',
    imageUrl: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=80',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: '100% Certified Purity',
    description: 'Every gold, diamond, and gemstone ornament at XYZ comes with hallmarked certification and purity guarantees.',
  },
  {
    title: 'Master Artisans',
    description: 'Handcrafted by generational goldsmiths who combine century-old filigree techniques with modern precision.',
  },
  {
    title: 'Bespoke Customization',
    description: 'Transform your dream designs into reality with custom 3D design previews and tailored gem selection at XYZ.',
  },
  {
    title: 'Transparent Pricing',
    description: 'Complete clarity in gold weight, gemstone breakdown, and making charges with no hidden overheads.',
  },
  {
    title: 'Lifetime Care & Polish',
    description: 'XYZ provides complimentary cleaning, inspection, and lifetime polish services for all our creations.',
  },
];
