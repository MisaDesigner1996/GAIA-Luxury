export type CurrencyCode = 'BHD' | 'AED' | 'SAR' | 'QAR' | 'KWD' | 'OMR' | 'USD' | 'EUR';

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  rateFromBhd: number;
  decimals: number;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'BHD', label: 'BD', rateFromBhd: 1, decimals: 3 },
  { code: 'AED', label: 'AED', rateFromBhd: 9.74, decimals: 0 },
  { code: 'SAR', label: 'SAR', rateFromBhd: 9.95, decimals: 0 },
  { code: 'QAR', label: 'QAR', rateFromBhd: 9.66, decimals: 0 },
  { code: 'KWD', label: 'KWD', rateFromBhd: 0.81, decimals: 3 },
  { code: 'OMR', label: 'OMR', rateFromBhd: 1.02, decimals: 3 },
  { code: 'USD', label: 'USD', rateFromBhd: 2.65, decimals: 0 },
  { code: 'EUR', label: 'EUR', rateFromBhd: 2.45, decimals: 0 },
];

export function formatPrice(bhdPrice: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];
  const converted = bhdPrice * cfg.rateFromBhd;
  return `${cfg.label} ${converted.toFixed(cfg.decimals)}`;
}

export type ProductCategory =
  | 'All'
  | 'Bags'
  | 'Notebooks'
  | 'Travel Luggage'
  | 'Perfumes & Scarves'
  | 'Headbands';

export interface Product {
  id: string;
  collection: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  priceBhd: number;
  image: string;
  blendMultiply?: boolean;
  description: string;
  isNew?: boolean;
}

export const CATALOG_TABS: ProductCategory[] = [
  'All',
  'Bags',
  'Notebooks',
  'Travel Luggage',
  'Perfumes & Scarves',
  'Headbands',
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  All: 'BEST SELLERS',
  Bags: 'SHOES & BAGS',
  Notebooks: 'NOTEBOOKS',
  'Travel Luggage': 'TRAVEL LUGGAGE',
  'Perfumes & Scarves': 'PERFUMES & SCARVES',
  Headbands: 'HEADBAND',
};

export const PRODUCTS: Product[] = [
  // BEST SELLERS (Homepage verbatim)
  {
    id: 'mini-pocketino-avocado',
    collection: 'BEST SELLERS',
    name: 'MINI POCKETINO - AVOCADO GREEN',
    category: 'Bags',
    priceBhd: 208,
    image: '/assets/gaia/best-mini-pocketino.jpg',
    blendMultiply: true,
    description: 'MINI POCKETINO - AVOCADO GREEN',
  },
  {
    id: 'pyramid-micro-gold',
    collection: 'BEST SELLERS',
    name: 'PYRAMID MICRO BAGS - GOLD',
    category: 'Bags',
    priceBhd: 109,
    image: '/assets/gaia/best-pyramid-gold.jpg',
    blendMultiply: true,
    description: 'PYRAMID MICRO BAGS - GOLD',
  },
  {
    id: 'pyramid-micro-python',
    collection: 'BEST SELLERS',
    name: 'PYRAMID MICRO PYTHON BAGS - NAVY TURQUOISE GOLD',
    category: 'Bags',
    priceBhd: 158,
    image: '/assets/gaia/best-pyramid-python.jpg',
    blendMultiply: true,
    description: 'PYRAMID MICRO PYTHON BAGS - NAVY TURQUOISE GOLD',
  },
  // CARRY ON SUITCASES (Verbatim)
  {
    id: 'luggage-black',
    collection: 'CARRY ON SUITCASES',
    name: 'METALLIC BLACK SUITCASE',
    category: 'Travel Luggage',
    priceBhd: 129,
    image: '/assets/gaia/luggage-black.jpg',
    description: 'METALLIC BLACK SUITCASE',
  },
  {
    id: 'luggage-gold',
    collection: 'CARRY ON SUITCASES',
    name: 'METALLIC GOLD SUITCASE',
    category: 'Travel Luggage',
    priceBhd: 129,
    image: '/assets/gaia/luggage-gold.jpg',
    description: 'METALLIC GOLD SUITCASE',
  },
  {
    id: 'luggage-pink',
    collection: 'CARRY ON SUITCASES',
    name: 'METALLIC PINK SUITCASE',
    category: 'Travel Luggage',
    priceBhd: 129,
    image: '/assets/gaia/luggage-pink.jpg',
    description: 'METALLIC PINK SUITCASE',
  },
  {
    id: 'luggage-silver',
    collection: 'CARRY ON SUITCASES',
    name: 'METALLIC SILVER SUITCASE',
    category: 'Travel Luggage',
    priceBhd: 129,
    image: '/assets/gaia/luggage-silver.jpg',
    description: 'METALLIC SILVER SUITCASE',
  },
  // GAIA NOTEBOOKS (Verbatim)
  {
    id: 'notebook-zebra',
    collection: 'GAIA NOTEBOOKS',
    name: 'NOTEBOOK - ZEBRA',
    category: 'Notebooks',
    priceBhd: 33,
    image: '/assets/gaia/notebook-zebra.jpg',
    blendMultiply: true,
    description: 'NOTEBOOK - ZEBRA',
  },
  {
    id: 'notebook-croco-burgundy',
    collection: 'GAIA NOTEBOOKS',
    name: 'NOTEBOOK - CROCO BURGUNDY',
    category: 'Notebooks',
    priceBhd: 33,
    image: '/assets/gaia/notebook-burgundy.jpg',
    blendMultiply: true,
    description: 'NOTEBOOK - CROCO BURGUNDY',
  },
  {
    id: 'notebook-croco-black',
    collection: 'GAIA NOTEBOOKS',
    name: 'NOTEBOOK - CROCO BLACK',
    category: 'Notebooks',
    priceBhd: 33,
    image: '/assets/gaia/notebook-black.jpg',
    blendMultiply: true,
    description: 'NOTEBOOK - CROCO BLACK',
  },
  {
    id: 'notebook-croco-green',
    collection: 'GAIA NOTEBOOKS',
    name: 'NOTEBOOK - CROCO GREEN',
    category: 'Notebooks',
    priceBhd: 33,
    image: '/assets/gaia/notebook-green.jpg',
    blendMultiply: true,
    description: 'NOTEBOOK - CROCO GREEN',
  },
  // Premium Perfumes (Verbatim)
  {
    id: 'perfume-arabian-knight',
    collection: 'Premium Perfumes',
    name: 'ARABIAN KNIGHT',
    category: 'Perfumes & Scarves',
    priceBhd: 59.9,
    image: '/assets/gaia/perfume-arabian-knight.jpg',
    description: 'ARABIAN KNIGHT',
  },
  {
    id: 'perfume-eden',
    collection: 'Premium Perfumes',
    name: 'EDEN',
    category: 'Perfumes & Scarves',
    priceBhd: 59.9,
    image: '/assets/gaia/perfume-eden.jpg',
    description: 'EDEN',
  },
  {
    id: 'perfume-oro',
    collection: 'Premium Perfumes',
    name: 'ORO',
    category: 'Perfumes & Scarves',
    priceBhd: 59.9,
    image: '/assets/gaia/perfume-oro.jpg',
    description: 'ORO',
  },
  {
    id: 'perfume-the-seven',
    collection: 'Premium Perfumes',
    name: 'THE SEVEN',
    category: 'Perfumes & Scarves',
    priceBhd: 59.9,
    image: '/assets/gaia/perfume-the-seven.jpg',
    description: 'THE SEVEN',
  },
  {
    id: 'perfume-warrior-queen',
    collection: 'Premium Perfumes',
    name: 'WARRIOR QUEEN',
    category: 'Perfumes & Scarves',
    priceBhd: 59.9,
    image: '/assets/gaia/perfume-warrior-queen.jpg',
    description: 'WARRIOR QUEEN',
  },
  // Scarves (Verbatim)
  {
    id: 'scarf-arabesque',
    collection: 'Scarves',
    name: 'ARABESQUE SCARF',
    category: 'Perfumes & Scarves',
    priceBhd: 116.9,
    image: '/assets/gaia/scarf-arabesque.jpg',
    description: 'ARABESQUE SCARF',
  },
  {
    id: 'scarf-chain',
    collection: 'Scarves',
    name: 'CHAIN SCARF',
    category: 'Perfumes & Scarves',
    priceBhd: 116.9,
    image: '/assets/gaia/scarf-chain.jpg',
    description: 'CHAIN SCARF',
  },
  {
    id: 'scarf-deco',
    collection: 'Scarves',
    name: 'DECO SCARF',
    category: 'Perfumes & Scarves',
    priceBhd: 116.9,
    image: '/assets/gaia/scarf-deco.jpg',
    description: 'DECO SCARF',
  },
  // Bags Scarves (Verbatim)
  {
    id: 'bagscarf-feathers',
    collection: 'Bags Scarves',
    name: 'FEATHERS SCARF',
    category: 'Perfumes & Scarves',
    priceBhd: 43,
    image: '/assets/gaia/bagscarf-feathers.jpg',
    isNew: true,
    description: 'FEATHERS SCARF',
  },
  {
    id: 'bagscarf-velvet',
    collection: 'Bags Scarves',
    name: 'VELVET SCARF',
    category: 'Perfumes & Scarves',
    priceBhd: 43,
    image: '/assets/gaia/bagscarf-velvet.jpg',
    isNew: true,
    description: 'VELVET SCARF',
  },
  {
    id: 'bagscarf-paintings',
    collection: 'Bags Scarves',
    name: 'PAINTINGS SCARF',
    category: 'Perfumes & Scarves',
    priceBhd: 43,
    image: '/assets/gaia/bagscarf-paintings.jpg',
    isNew: true,
    description: 'PAINTINGS SCARF',
  },
  {
    id: 'bagscarf-floral',
    collection: 'Bags Scarves',
    name: 'FLORAL SCARF',
    category: 'Perfumes & Scarves',
    priceBhd: 43,
    image: '/assets/gaia/bagscarf-floral.jpg',
    description: 'FLORAL SCARF',
  },
  // Headband Styles (Verbatim)
  {
    id: 'headband-matte-blue',
    collection: 'Headband Styles',
    name: 'MATTE CRYSTAL BLUE',
    category: 'Headbands',
    priceBhd: 65,
    image: '/assets/gaia/headband-matte-blue.jpg',
    description: 'MATTE CRYSTAL BLUE',
  },
  {
    id: 'headband-matte-burgundy',
    collection: 'Headband Styles',
    name: 'MATTE CRYSTAL BURGUNDY',
    category: 'Headbands',
    priceBhd: 65,
    image: '/assets/gaia/headband-matte-burgundy.jpg',
    description: 'MATTE CRYSTAL BURGUNDY',
  },
  {
    id: 'headband-matte-champagne',
    collection: 'Headband Styles',
    name: 'MATTE CRYSTAL CHAMPAGNE',
    category: 'Headbands',
    priceBhd: 65,
    image: '/assets/gaia/headband-matte-champagne.jpg',
    description: 'MATTE CRYSTAL CHAMPAGNE',
  },
  {
    id: 'headband-matte-darkblue',
    collection: 'Headband Styles',
    name: 'MATTE CRYSTAL DARK BLUE',
    category: 'Headbands',
    priceBhd: 65,
    image: '/assets/gaia/headband-matte-darkblue.jpg',
    description: 'MATTE CRYSTAL DARK BLUE',
  },
  {
    id: 'headband-matte-gold',
    collection: 'Headband Styles',
    name: 'MATTE CRYSTAL GOLD',
    category: 'Headbands',
    priceBhd: 65,
    image: '/assets/gaia/headband-matte-gold.jpg',
    description: 'MATTE CRYSTAL GOLD',
  },
  {
    id: 'headband-shiny-jade',
    collection: 'Headband Styles',
    name: 'SHINY CRYSTAL JADE',
    category: 'Headbands',
    priceBhd: 65,
    image: '/assets/gaia/headband-shiny-jade.jpg',
    description: 'SHINY CRYSTAL JADE',
  },
];

// Exact original BEST SELLERS first, followed by original category items
export const ALL_FEATURED_IDS = [
  'mini-pocketino-avocado',
  'pyramid-micro-gold',
  'pyramid-micro-python',
  'luggage-gold',
  'luggage-black',
  'notebook-zebra',
  'notebook-croco-burgundy',
  'perfume-oro',
  'headband-matte-champagne',
  'bagscarf-feathers',
  'headband-shiny-jade',
  'scarf-arabesque',
];

export const CONTACT_INFO = {
  phone: '+973 77057779',
  phoneHref: 'tel:+97377057779',
  whatsappHref: 'https://wa.me/97377057779',
  email: 'contact@gaialuxury.com',
  emailHref: 'mailto:contact@gaialuxury.com',
  location: 'Seef District, Kingdom of Bahrain',
};
