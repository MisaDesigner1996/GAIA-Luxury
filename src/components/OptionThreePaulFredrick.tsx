import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gem,
  Globe,
  Headphones,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Package,
  Pause,
  Phone,
  Play,
  Search,
  ShieldCheck,
  ShoppingBag,
  Tag,
  X,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  CONTACT_INFO,
  CURRENCIES,
  CurrencyCode,
  formatPrice,
  Product,
  ProductCategory,
  PRODUCTS,
} from '../data/gaiaData';
import type { InfoModalType } from './InfoModal';
import { FooterAccordion } from './FooterAccordion';
import { PaymentLogos } from './PaymentLogos';
import { Reveal } from './Reveal';
import { lockBodyScroll } from '../utils/scrollLock';

interface OptionThreePaulFredrickProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  language: 'en' | 'ar';
  onLanguageToggle: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenInfo: (type: InfoModalType) => void;
  onSelectProduct: (product: Product) => void;
  pauseAutoPlay?: boolean;
}

const OPT3_HD_FILES = new Set([
  'bagscarf-feathers.jpg',
  'bagscarf-floral.jpg',
  'bagscarf-paintings.jpg',
  'bagscarf-velvet.jpg',
  'best-mini-pocketino.jpg',
  'best-pyramid-gold.jpg',
  'best-pyramid-python.jpg',
  'editorial-comfy-loafers.jpg',
  'editorial-m-shoes.jpg',
  'editorial-oro-parfum.jpg',
  'editorial-pyramid-bag.jpg',
  'headband-matte-blue.jpg',
  'headband-matte-burgundy.jpg',
  'headband-matte-champagne.jpg',
  'headband-matte-darkblue.jpg',
  'headband-matte-gold.jpg',
  'headband-shiny-jade.jpg',
  'hero-left-pocketino.jpg',
  'hero-right-pocketino.jpg',
  'luggage-black.jpg',
  'luggage-gold.jpg',
  'luggage-pink.jpg',
  'luggage-silver.jpg',
  'notebook-black.jpg',
  'notebook-burgundy.jpg',
  'notebook-green.jpg',
  'notebook-zebra.jpg',
  'perfume-arabian-knight.jpg',
  'perfume-eden.jpg',
  'perfume-oro.jpg',
  'perfume-the-seven.jpg',
  'perfume-warrior-queen.jpg',
  'scarf-arabesque.jpg',
  'scarf-chain.jpg',
  'scarf-deco.jpg',
]);

function toHd(src: string): string {
  const prefix = '/assets/gaia/';
  if (!src.startsWith(prefix)) return src;
  const filename = src.slice(prefix.length);
  return OPT3_HD_FILES.has(filename) ? `${prefix}hd/${filename}` : src;
}

function splitCurrencyAmount(bhdPrice: number, currency: CurrencyCode): { code: string; value: string } {
  const cfg = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];
  const converted = bhdPrice * cfg.rateFromBhd;
  return {
    code: cfg.label,
    value: cfg.decimals === 0 ? Math.round(converted).toString() : converted.toFixed(converted % 1 === 0 ? 0 : 1),
  };
}

interface CategorySlide {
  id: string;
  title: string;
  category: ProductCategory;
  startingBhd: number;
  image: string;
  objectPos?: string;
}

const CATEGORY_SLIDES: CategorySlide[] = [
  {
    id: 'cat-bags',
    title: 'SHOES & BAGS',
    category: 'Bags',
    startingBhd: 109,
    image: '/assets/gaia/hd/editorial-pyramid-bag.jpg',
  },
  {
    id: 'cat-notebooks',
    title: 'NOTEBOOKS',
    category: 'Notebooks',
    startingBhd: 33,
    image: '/assets/gaia/hd/notebook-burgundy.jpg',
  },
  {
    id: 'cat-luggage',
    title: 'TRAVEL LUGGAGE',
    category: 'Travel Luggage',
    startingBhd: 129,
    image: '/assets/gaia/hd/luggage-gold.jpg',
  },
  {
    id: 'cat-perfumes',
    title: 'PERFUMES',
    category: 'Perfumes & Scarves',
    startingBhd: 59.9,
    image: '/assets/gaia/hd/editorial-oro-parfum.jpg',
  },
  {
    id: 'cat-headbands',
    title: 'HEADBANDS',
    category: 'Headbands',
    startingBhd: 65,
    image: '/assets/gaia/hd/headband-matte-burgundy.jpg',
    objectPos: 'object-top',
  },
  {
    id: 'cat-scarves',
    title: 'SILK SCARVES',
    category: 'Perfumes & Scarves',
    startingBhd: 43,
    image: '/assets/gaia/hd/scarf-arabesque.jpg',
    objectPos: 'object-top',
  },
];

const ANNOUNCEMENTS = [
  'GAIA Luxury — Signature Pocketino, Pyramid Bag & Carry On Suitcases',
  'Crafted in the Kingdom of Bahrain · Shipping in 8 Global Currencies',
  'Personal Concierge Available Daily · +973 77057779',
];

const TREND_TILES: {
  title: string;
  cta: string;
  image: string;
  category: ProductCategory;
  objectPos?: string;
}[] = [
  {
    title: 'Comfy Loafers',
    cta: 'Shop Shoes & Bags',
    image: '/assets/gaia/hd/editorial-comfy-loafers.jpg',
    category: 'Bags',
  },
  {
    title: 'M Shoes',
    cta: 'Shop Footwear',
    image: '/assets/gaia/hd/editorial-m-shoes.jpg',
    category: 'Bags',
  },
  {
    title: 'Pyramid Bag',
    cta: 'Shop Handbags',
    image: '/assets/gaia/hd/editorial-pyramid-bag.jpg',
    category: 'Bags',
  },
  {
    title: 'Silk Scarves',
    cta: 'Shop Scarves',
    image: '/assets/gaia/hd/scarf-arabesque.jpg',
    category: 'Perfumes & Scarves',
    objectPos: 'object-top',
  },
];

const NAV_LINKS: { label: string; category?: ProductCategory; info?: InfoModalType }[] = [
  { label: 'Best Sellers', category: 'All' },
  { label: 'Shoes & Bags', category: 'Bags' },
  { label: 'Notebooks', category: 'Notebooks' },
  { label: 'Travel Luggage', category: 'Travel Luggage' },
  { label: 'Perfumes & Scarves', category: 'Perfumes & Scarves' },
  { label: 'Headbands', category: 'Headbands' },
  { label: 'About Us', info: 'about' },
];

export function OptionThreePaulFredrick({
  currency,
  onCurrencyChange,
  language,
  onLanguageToggle,
  bagCount,
  onOpenBag,
  onOpenInfo,
  onSelectProduct,
  pauseAutoPlay = false,
}: OptionThreePaulFredrickProps) {
  const hdProducts = useMemo(
    () => PRODUCTS.map((p) => ({ ...p, image: toHd(p.image) })),
    []
  );

  const [tickerIndex, setTickerIndex] = useState(0);
  const [tickerPaused, setTickerPaused] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currencyOpen, setCurrencyOpen] = useState(false);

  const [drawerCategory, setDrawerCategory] = useState<ProductCategory | null>(null);
  const [drawerTitle, setDrawerTitle] = useState<string>('');
  const [lookbookOpen, setLookbookOpen] = useState(false);
  const [lookbookIdx, setLookbookIdx] = useState(0);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [sliderProgress, setSliderProgress] = useState(0.28);
  const categoryRailRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const luggageProducts = useMemo(
    () => hdProducts.filter((p) => p.category === 'Travel Luggage'),
    [hdProducts]
  );

  const drawerProducts = useMemo(() => {
    if (!drawerCategory) return [];
    if (drawerCategory === 'All') return hdProducts.slice(0, 12);
    return hdProducts.filter((p) => p.category === drawerCategory);
  }, [drawerCategory, hdProducts]);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchMatches = useMemo(() => {
    if (!trimmedQuery) return [];
    return hdProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.collection.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery)
      )
      .slice(0, 6);
  }, [hdProducts, trimmedQuery]);

  // Subtle rotating announcement bar matching PF top bar cadence
  useEffect(() => {
    if (tickerPaused || pauseAutoPlay) return;
    const id = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [tickerPaused, pauseAutoPlay]);

  // Body scroll lock for overlays
  useEffect(() => {
    if (!menuOpen && !drawerCategory && !lookbookOpen) return;
    return lockBodyScroll();
  }, [menuOpen, drawerCategory, lookbookOpen]);

  // Click outside for currency & search dropdowns
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const openCollection = (category: ProductCategory, customTitle?: string) => {
    setDrawerCategory(category);
    setDrawerTitle(customTitle ?? CATEGORY_LABELS[category]);
    setMenuOpen(false);
    setSearchOpen(false);
  };

  const handleRailScroll = () => {
    const el = categoryRailRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    // Start visible handle at ~28% width so it feels like Paul Fredrick's slim track
    setSliderProgress(0.28 + Math.min(1, Math.max(0, ratio)) * 0.72);
  };

  const scrollCategoryRail = (direction: 'prev' | 'next') => {
    const el = categoryRailRef.current;
    if (!el) return;
    const cardStep = Math.max(260, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === 'next' ? cardStep : -cardStep,
      behavior: 'smooth',
    });
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  const headbandPrice = formatPrice(65, currency);

  return (
    <div id="top-opt3" className="min-h-screen bg-white text-[#1e1b16]">
      {/* 1. Slim Dark Espresso Announcement Bar (Matches PF Top Bar) */}
      <div className="flex min-h-[34px] w-full items-center justify-center bg-[#231f18] px-4 py-1.5 text-center text-white">
        <div className="flex max-w-[1440px] items-center justify-center gap-2.5 text-[11px] font-medium tracking-[0.02em] sm:text-[11.5px]">
          <span className="line-clamp-1">{ANNOUNCEMENTS[tickerIndex]}</span>
          <span className="hidden text-[#cb9f56] sm:inline" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => openCollection('All', 'Best Sellers')}
            className="hidden whitespace-nowrap font-semibold text-[#e2bc71] underline underline-offset-2 transition-colors hover:text-white sm:inline"
          >
            Shop Now
          </button>
          <button
            type="button"
            onClick={() => setTickerPaused((p) => !p)}
            aria-label={tickerPaused ? 'Resume announcements' : 'Pause announcements'}
            className="ml-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:text-white"
          >
            {tickerPaused ? (
              <Play className="h-2.5 w-2.5 fill-current" />
            ) : (
              <Pause className="h-2.5 w-2.5 fill-current" />
            )}
          </button>
        </div>
      </div>

      {/* 2. Two-Tier Editorial Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#e5e0d7] bg-white/98 backdrop-blur-sm">
        {/* Desktop Utility Micro-Row (Exact PF right-aligned "Sign In | Join for Free") */}
        <div className="hidden border-b border-[#f0ece4] md:block">
          <div className="mx-auto flex h-[30px] max-w-[1440px] items-center justify-end gap-4 px-8 text-[11px] text-[#3a342b]">
            <div ref={currencyRef} className="relative">
              <button
                type="button"
                onClick={() => setCurrencyOpen((o) => !o)}
                className="flex items-center gap-1 whitespace-nowrap tabular-nums transition-colors hover:text-[#8c6a2e]"
              >
                <span>{currency}</span>
                <ChevronDown className="h-3 w-3" strokeWidth={1.6} />
              </button>
              {currencyOpen && (
                <div className="animate-gaia-panel absolute right-0 top-[calc(100%+4px)] z-50 w-24 border border-[#e5e0d7] bg-white py-1 shadow-md">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        onCurrencyChange(c.code);
                        setCurrencyOpen(false);
                      }}
                      className={`block w-full px-3 py-1.5 text-left text-[11px] transition-colors hover:bg-[#f4f2ee] ${
                        c.code === currency ? 'font-semibold text-[#8c6a2e]' : 'text-[#3a342b]'
                      }`}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="h-2.5 w-px bg-[#d6d1c7]" aria-hidden="true" />
            <button
              type="button"
              onClick={onLanguageToggle}
              className="whitespace-nowrap transition-colors hover:text-[#8c6a2e]"
            >
              {language === 'en' ? 'العربية' : 'EN'}
            </button>
            <span className="h-2.5 w-px bg-[#d6d1c7]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onOpenInfo('account')}
              className="whitespace-nowrap transition-colors hover:text-[#8c6a2e]"
            >
              My Account
            </button>
            <span className="h-2.5 w-px bg-[#d6d1c7]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onOpenInfo('location')}
              className="whitespace-nowrap transition-colors hover:text-[#8c6a2e]"
            >
              Location
            </button>
          </div>
        </div>

        {/* Main Header Row */}
        <div
          ref={searchWrapRef}
          className="relative mx-auto flex h-[58px] max-w-[1440px] items-center justify-between gap-4 px-3 sm:px-6 md:h-[62px] md:px-8"
        >
          {/* Mobile Left Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center text-[#1e1b16] transition-colors hover:text-[#8c6a2e] lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          </button>

          {/* Brand Logo (Exact shared GAIA Luxury logo) */}
          <a
            href="#top-opt3"
            aria-label="GAIA Luxury Home"
            className="flex shrink-0 items-center transition-opacity hover:opacity-85 lg:mr-4"
          >
            <img
              src="/assets/gaia/gaia-logo.png"
              alt="GAIA"
              className="h-9 w-auto object-contain sm:h-10 md:h-[42px]"
            />
          </a>

          {/* Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary categories"
            className="hidden min-w-0 flex-1 items-center gap-5 overflow-x-auto no-scrollbar lg:flex xl:gap-6"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.category) openCollection(item.category, item.label);
                  if (item.info) onOpenInfo(item.info);
                }}
                className="shrink-0 whitespace-nowrap text-[12px] font-medium tracking-[0.01em] text-[#231f18] underline-offset-4 transition-colors hover:text-[#8c6a2e] hover:underline"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons (Search + Bag) */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((o) => !o)}
              aria-label={searchOpen ? 'Close search' : 'Search products'}
              className="flex h-10 w-10 items-center justify-center text-[#1e1b16] transition-colors hover:text-[#8c6a2e]"
            >
              {searchOpen ? (
                <X className="h-[18px] w-[18px]" strokeWidth={1.6} />
              ) : (
                <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag (${bagCount})`}
              className="relative flex h-10 min-w-[40px] items-center justify-center text-[#1e1b16] transition-colors hover:text-[#8c6a2e]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {bagCount > 0 && (
                <span className="ml-1 inline-flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#231f18] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>
          </div>

          {/* Live Inline Search Dropdown */}
          {searchOpen && (
            <div className="animate-gaia-panel absolute left-0 right-0 top-full z-50 border-y border-[#e5e0d7] bg-white px-4 py-3.5 shadow-lg sm:px-8">
              <div className="mx-auto max-w-[760px]">
                <div className="flex h-11 items-center border-b border-[#231f18] px-1">
                  <Search className="h-4 w-4 shrink-0 text-[#5e574b]" strokeWidth={1.6} />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Pocketino, Pyramid Bag, Perfumes, Suitcases..."
                    aria-label="Search GAIA Luxury collection"
                    className="w-full min-w-0 bg-transparent px-3 text-[16px] text-[#1e1b16] placeholder:text-[#857d70] focus:outline-none sm:text-[14px]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="p-1 text-[#5e574b] hover:text-[#1e1b16]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {trimmedQuery.length > 0 && (
                  <div className="mt-3 max-h-[55dvh] overflow-y-auto">
                    {searchMatches.length === 0 ? (
                      <p className="py-4 text-center text-[13px] text-[#5e574b]">
                        No items matched &ldquo;{searchQuery}&rdquo;.
                      </p>
                    ) : (
                      <ul className="divide-y divide-[#f0ece4]">
                        {searchMatches.map((product) => (
                          <li key={product.id}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectProduct(product);
                                setSearchOpen(false);
                              }}
                              className="flex w-full items-center gap-3.5 py-2.5 text-left transition-colors hover:bg-[#f7f6f3] px-2"
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                referrerPolicy="no-referrer"
                                className={`h-12 w-12 shrink-0 bg-[#f7f6f3] object-contain p-0.5 ${
                                  product.blendMultiply ? 'mix-blend-multiply' : ''
                                }`}
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[13px] font-medium text-[#1e1b16]">
                                  {product.name}
                                </p>
                                <p className="text-[11px] text-[#5e574b]">{product.collection}</p>
                              </div>
                              <span className="shrink-0 text-[12px] font-semibold text-[#8c6a2e] tabular-nums">
                                {formatPrice(product.priceBhd, currency)}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sub-Header Dual Info Strip (Exact PF "Essential Shirts: 3 for $199 | Free Shipping...") */}
        <div className="border-t border-[#e5e0d7] bg-[#f4f2ee]">
          <div className="mx-auto grid max-w-[1160px] grid-cols-2 divide-x divide-[#ded8cd]">
            <button
              type="button"
              onClick={() => openCollection('Bags', 'Shoes & Bags')}
              className="flex items-center justify-center gap-2 px-3 py-2 text-[10.5px] font-medium text-[#231f18] transition-colors hover:text-[#8c6a2e] sm:gap-2.5 sm:text-[11.5px]"
            >
              <Tag className="h-3.5 w-3.5 shrink-0 text-[#5e574b]" strokeWidth={1.6} />
              <span className="truncate">Signature Pocketino &amp; Pyramid Bag</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('shipping')}
              className="flex items-center justify-center gap-2 px-3 py-2 text-[10.5px] font-medium text-[#231f18] transition-colors hover:text-[#8c6a2e] sm:gap-2.5 sm:text-[11.5px]"
            >
              <Globe className="h-3.5 w-3.5 shrink-0 text-[#5e574b]" strokeWidth={1.6} />
              <span className="truncate">Shipping in 8 Global Currencies</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 3. Full-Width Dramatic Campaign Hero Banner */}
        <section className="relative h-[460px] w-full overflow-hidden bg-[#181310] sm:h-[520px] lg:h-[560px]">
          <img
            src="/assets/aistudio/image_91847bc5.png"
            alt="GAIA Luxury burgundy croc Pocketino handbag with crystal strap"
            referrerPolicy="no-referrer"
            className="animate-gaia-hero-img h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#120e0b]/68 via-[#120e0b]/52 to-[#120e0b]/74"
            aria-hidden="true"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <p className="font-pf-serif text-[13px] font-normal uppercase tracking-[0.26em] text-white/95 animate-gaia-rise sm:text-[17px]">
              The Signature Collection
            </p>
            <h1
              style={{ animationDelay: '70ms' }}
              className="font-pf-serif mt-2 text-[48px] font-light uppercase leading-[1.02] tracking-[0.06em] text-[#e2bc71] animate-gaia-rise sm:mt-2.5 sm:text-[68px] lg:text-[82px]"
            >
              Pocketino
            </h1>
            <p
              style={{ animationDelay: '130ms' }}
              className="font-pf-serif mt-3 text-[20px] font-normal leading-snug text-white animate-gaia-rise sm:mt-4 sm:text-[26px] lg:text-[30px]"
            >
              Architectural Forms <span className="font-semibold">Crafted in Bahrain</span>
            </p>
            <button
              type="button"
              onClick={() => openCollection('Bags', 'Shoes & Bags')}
              style={{ animationDelay: '190ms' }}
              className="gaia-btn mt-6 h-[44px] min-w-[210px] bg-white px-8 text-[12px] font-medium tracking-[0.03em] text-[#1e1b16] hover:bg-[#f4ece0] animate-gaia-rise sm:mt-7 sm:min-w-[228px]"
            >
              Shop The Collection
            </button>
          </div>
        </section>

        {/* 4. "Shop by Category" Portrait Card Slider (Exact PF Price Callout Cards) */}
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 md:py-14 lg:px-8">
          <div className="mb-6 flex items-baseline justify-between gap-4 sm:mb-7">
            <h2 className="font-pf-serif text-[26px] font-normal leading-tight text-[#1e1b16] sm:text-[32px]">
              Shop by Category
            </h2>
          </div>

          <div
            ref={categoryRailRef}
            onScroll={handleRailScroll}
            className="no-scrollbar gaia-snap-pad -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:gap-5 sm:px-0"
          >
            {CATEGORY_SLIDES.map((slide) => {
              const price = splitCurrencyAmount(slide.startingBhd, currency);
              return (
                <div
                  key={slide.id}
                  className="w-[70%] shrink-0 snap-start sm:w-[43%] md:w-[31%] lg:w-[23.4%]"
                >
                  <button
                    type="button"
                    onClick={() => openCollection(slide.category, slide.title)}
                    className="group relative block aspect-[3/3.9] w-full overflow-hidden bg-[#231f18] text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8c6a2e] focus-visible:ring-offset-2"
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${
                        slide.objectPos ?? 'object-center'
                      }`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/28 via-black/48 to-black/52 transition-opacity duration-300 group-hover:from-black/38 group-hover:via-black/56"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-white">
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.09em] sm:text-[13.5px]">
                        {slide.title}
                      </span>
                      <span className="mt-0.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-white/90 sm:text-[11px]">
                        Starting at
                      </span>
                      <div className="mt-1.5 flex items-start justify-center leading-none tabular-nums">
                        <span className="font-pf-price mr-1 mt-1.5 text-[18px] font-semibold tracking-wide text-white/95 sm:mt-2 sm:text-[22px]">
                          {price.code}
                        </span>
                        <span className="font-pf-price text-[64px] font-semibold leading-[0.88] tracking-[-0.02em] text-white sm:text-[78px] lg:text-[84px]">
                          {price.value}
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
            <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
          </div>

          {/* Slim Progress Track + Prev/Next Arrows (Exact PF Signature Bar) */}
          <div className="mt-6 flex items-center gap-6 sm:mt-8">
            <div className="relative h-[2px] flex-1 overflow-hidden bg-[#e5e0d7]">
              <div
                style={{ width: `${Math.min(100, Math.max(24, sliderProgress * 100))}%` }}
                className="h-full bg-[#231f18] transition-[width] duration-300 ease-out"
              />
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => scrollCategoryRail('prev')}
                aria-label="Scroll categories left"
                className="flex h-9 w-9 items-center justify-center text-[#5e574b] transition-colors hover:text-[#1e1b16]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => scrollCategoryRail('next')}
                aria-label="Scroll categories right"
                className="flex h-9 w-9 items-center justify-center text-[#5e574b] transition-colors hover:text-[#1e1b16]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </section>

        {/* 5. Full-Width Warm Espresso Mid Banner (Exact PF "Gifts For Every Guy" Band) */}
        <section className="relative flex min-h-[260px] w-full items-center overflow-hidden bg-[#211912] sm:min-h-[300px] lg:min-h-[330px]">
          <img
            src="/assets/gaia/hd/editorial-oro-parfum.jpg"
            alt="Oro Eau de Parfum by GAIA Luxury"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center lg:object-[72%_center]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1d150f]/94 via-[#1d150f]/76 to-[#1d150f]/30"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-14">
            <Reveal className="max-w-lg text-white">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#e2bc71]">
                Signature Fragrance &amp; Silk
              </p>
              <h2 className="font-pf-serif mt-2 text-[34px] font-light leading-[1.08] text-white sm:text-[42px] lg:text-[46px]">
                Perfumes &amp; Scarves
              </h2>
              <button
                type="button"
                onClick={() => openCollection('Perfumes & Scarves', 'Perfumes & Scarves')}
                className="gaia-btn mt-5 h-[42px] min-w-[186px] border border-white/85 bg-transparent px-7 text-[12px] font-medium text-white hover:bg-white hover:text-[#1e1b16]"
              >
                Explore Collection
              </button>
            </Reveal>
          </div>
        </section>

        {/* 6. "Discover What's on Trend." + Edge-to-Edge 2x2 Editorial Photo Grid */}
        <section className="w-full pt-12 sm:pt-14">
          <div className="px-4 pb-8 text-center sm:pb-10">
            <h2 className="font-pf-serif text-[30px] font-normal leading-tight text-[#1e1b16] sm:text-[38px]">
              Discover What&rsquo;s on Trend.
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 gap-0 sm:grid-cols-2">
            {TREND_TILES.map((tile) => (
              <button
                key={tile.title}
                type="button"
                onClick={() => openCollection(tile.category, tile.title)}
                className="group relative block aspect-[4/4.2] w-full overflow-hidden bg-[#1e1b16] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e2bc71] sm:aspect-[1/1.02]"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${
                    tile.objectPos ?? 'object-center'
                  }`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/14 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8 lg:p-10">
                  <h3 className="font-pf-serif text-[26px] font-normal leading-tight sm:text-[30px] lg:text-[34px]">
                    {tile.title}
                  </h3>
                  <span className="gaia-link-underline mt-1.5 inline-block text-[12px] font-medium tracking-[0.02em] text-white/95">
                    {tile.cta}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 7. 3-Column Trust / Service Strip (Exact PF Band Under 2x2 Grid) */}
        <section className="w-full border-b border-[#ece7de] bg-[#faf9f7]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-7 px-6 py-10 sm:py-11 md:grid-cols-3 md:gap-10 lg:px-10">
            {[
              {
                icon: ShieldCheck,
                title: 'Crafted in Bahrain',
                body: 'Original contemporary silhouettes across handbags, footwear, luggage, and fragrance.',
              },
              {
                icon: Globe,
                title: 'Multi-Currency Pricing',
                body: 'Browse and order in BHD, AED, SAR, QAR, KWD, OMR, USD, or EUR with instant conversion.',
              },
              {
                icon: Phone,
                title: 'Personal Concierge',
                body: 'Direct client care on WhatsApp and email for sizing, private viewings, and gifting.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#5e574b]" strokeWidth={1.4} />
                  <div>
                    <h3 className="text-[12.5px] font-semibold text-[#1e1b16]">{item.title}</h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#5e574b]">{item.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. Framed Widescreen Lookbook Showcase ("Video" Frame + Caption Bar) */}
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 md:py-14 lg:px-8">
          <div className="overflow-hidden bg-[#f4f2ee]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181512] sm:aspect-[2.15/1]">
              <div className="grid h-full w-full grid-cols-2 gap-0">
                <img
                  src="/assets/gaia/hd/luggage-gold.jpg"
                  alt="GAIA Metallic Gold Carry On Suitcase"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <img
                  src="/assets/gaia/hd/luggage-black.jpg"
                  alt="GAIA Metallic Black Carry On Suitcase"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-black/22"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => {
                  setLookbookIdx(0);
                  setLookbookOpen(true);
                }}
                aria-label="Preview Carry On Suitcases Lookbook"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1e1b16] shadow-xl transition-transform duration-300 hover:scale-105 hover:bg-white sm:h-[78px] sm:w-[78px]"
              >
                <Play className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7" />
              </button>
            </div>

            <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7">
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5e574b]">
                  Travel Essentials
                </p>
                <h2 className="font-pf-serif mt-1 text-[28px] font-normal leading-tight text-[#1e1b16] sm:text-[34px]">
                  Carry On Suitcases
                </h2>
                <p className="mt-1 text-[12.5px] text-[#5e574b]">
                  Signature ripple-embossed hard shells available in Metallic Gold, Black, Pink, and Silver.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openCollection('Travel Luggage', 'Carry On Suitcases')}
                className="gaia-btn h-[44px] w-full shrink-0 bg-[#1e1b16] px-8 text-[12px] font-medium text-white hover:bg-[#383126] sm:w-auto sm:min-w-[200px]"
              >
                See The Collection
              </button>
            </div>
          </div>
        </section>

        {/* 9. Asymmetric Split Banner (Exact PF "Essential Shirts Now 3 For $199") */}
        <section className="w-full bg-[#f4f2ee]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:col-span-5 lg:px-12">
              <Reveal>
                <h2 className="font-pf-serif text-[32px] font-normal leading-[1.12] text-[#1e1b16] sm:text-[38px] lg:text-[42px]">
                  Headband Styles
                  <br />
                  Crystal Embellished
                </h2>
                <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5e574b] tabular-nums">
                  Matte &amp; Shiny Finishes · {headbandPrice}
                </p>
                <button
                  type="button"
                  onClick={() => openCollection('Headbands', 'Headband Styles')}
                  className="gaia-btn mt-5 h-[44px] w-full max-w-[360px] bg-[#1e1b16] px-8 text-[12px] font-medium text-white hover:bg-[#383126]"
                >
                  Shop Headbands
                </button>
              </Reveal>
            </div>

            <div className="grid aspect-[4/2.6] w-full grid-cols-2 gap-0 sm:aspect-[16/8.5] lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
              <div className="relative overflow-hidden bg-[#ebe7df]">
                <img
                  src="/assets/gaia/hd/headband-matte-champagne.jpg"
                  alt="Matte Crystal Champagne Headband"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="relative overflow-hidden bg-[#ebe7df]">
                <img
                  src="/assets/gaia/hd/headband-shiny-jade.jpg"
                  alt="Shiny Crystal Jade Headband"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 10. Split Heritage Panel + 7-Column Benefit Icon Strip (Exact PF Style Club Section) */}
        <section className="w-full pt-12 sm:pt-14">
          <div className="grid w-full grid-cols-1 items-stretch lg:grid-cols-2">
            <div className="flex flex-col items-center justify-center bg-[#e6e2da] px-8 py-14 text-center sm:px-14 sm:py-20 lg:min-h-[500px]">
              <Reveal className="max-w-md">
                <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#5e574b]">
                  Kingdom of Bahrain
                </p>
                <h2 className="font-pf-serif mt-2.5 text-[34px] font-normal leading-tight text-[#1e1b16] sm:text-[42px]">
                  GAIA Luxury House
                </h2>
                <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#4f473c]">
                  Contemporary luxury handbags, shoes, travel luggage, notebooks, perfumes, scarves,
                  and crystal headbands crafted with poise and personal concierge service.
                </p>
                <div className="mt-6 flex items-center justify-center gap-7 text-[12px] font-medium text-[#1e1b16]">
                  <button
                    type="button"
                    onClick={() => onOpenInfo('about')}
                    className="gaia-link-underline"
                  >
                    About Us
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('location')}
                    className="gaia-link-underline"
                  >
                    Visit Location
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="relative aspect-[4/3.2] w-full overflow-hidden bg-[#d8cfc2] lg:aspect-auto lg:min-h-[500px]">
              <img
                src="/assets/gaia/hd/hero-left-pocketino.jpg"
                alt="Blush Pocketino handbag resting on coastal sand with pink roses"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* 7-Item Horizontal Icon Bar */}
          <div className="w-full border-y border-[#e5e0d7] bg-[#f4f2ee]">
            <div className="no-scrollbar gaia-snap-pad mx-auto flex max-w-[1440px] snap-x snap-mandatory items-stretch justify-between gap-4 overflow-x-auto px-4 py-7 sm:grid sm:grid-cols-4 sm:gap-y-6 sm:px-6 md:grid-cols-7 lg:px-10">
              {[
                { icon: Gem, label: 'Architectural Design' },
                { icon: Package, label: 'Signature Packaging' },
                { icon: Globe, label: '8 Global Currencies' },
                { icon: ShieldCheck, label: 'Secure Payments' },
                { icon: Headphones, label: 'WhatsApp Concierge' },
                { icon: MapPin, label: 'Seef District, Bahrain' },
                { icon: Mail, label: 'Private Styling' },
              ].map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.label}
                    className="flex min-w-[108px] shrink-0 snap-start flex-col items-center justify-start gap-2.5 text-center sm:min-w-0"
                  >
                    <Icon className="h-5 w-5 text-[#5e574b]" strokeWidth={1.35} />
                    <span className="max-w-[120px] text-[11px] font-medium leading-snug text-[#3a342b]">
                      {benefit.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 11. Monumental Dark Footer with Cropped Giant Brand Wordmark */}
      <footer className="bg-[#151310] text-white">
        <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-12 md:pt-16 lg:px-10">
          <div className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Newsletter Signup */}
            <div className="lg:col-span-4 lg:pr-8">
              <h3 className="text-[14px] font-medium text-white">Subscribe To Our Emails</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[#bab4aa]">
                Receive seasonal collection previews, private invitations, and new arrival updates from
                GAIA Luxury.
              </p>

              {newsletterSubscribed ? (
                <p className="mt-5 border-b border-[#cb9f56] pb-2.5 text-[12.5px] text-[#e2bc71]">
                  Thank you for subscribing to GAIA Luxury updates.
                </p>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="mt-5 flex items-center border-b border-white/65 pb-2 focus-within:border-[#e2bc71]"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email"
                    aria-label="Email address"
                    className="w-full min-w-0 bg-transparent text-[16px] text-white placeholder:text-[#9c958b] focus:outline-none sm:text-[13px]"
                  />
                  <button
                    type="submit"
                    className="ml-3 shrink-0 whitespace-nowrap text-[12px] font-medium text-white transition-colors hover:text-[#e2bc71]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            {/* Columns 2-4: Accordion on mobile (+ / -), clean grid on desktop */}
            <div className="flex flex-col md:grid md:grid-cols-3 md:gap-8 lg:col-span-7">
              <FooterAccordion
                title="Categories"
                headingClassName="text-[13px] font-medium text-white"
                bodyClassName="mt-0 md:mt-4"
                borderClassName="border-b border-white/15"
                iconClassName="text-white"
              >
                <ul className="space-y-1 text-[12.5px] text-[#cfcbc4] md:space-y-2.5 md:text-[12px]">
                  {[
                    ['Shoes & Bags', 'Bags'],
                    ['Notebooks', 'Notebooks'],
                    ['Travel Luggage', 'Travel Luggage'],
                    ['Perfumes & Scarves', 'Perfumes & Scarves'],
                    ['Headbands', 'Headbands'],
                  ].map(([label, cat]) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={() => openCollection(cat as ProductCategory, label)}
                        className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </FooterAccordion>

              <FooterAccordion
                title="Explore"
                headingClassName="text-[13px] font-medium text-white"
                bodyClassName="mt-0 md:mt-4"
                borderClassName="border-b border-white/15"
                iconClassName="text-white"
              >
                <ul className="space-y-1 text-[12.5px] text-[#cfcbc4] md:space-y-2.5 md:text-[12px]">
                  <li>
                    <button
                      type="button"
                      onClick={() => openCollection('All', 'Best Sellers')}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      Best Sellers
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setLookbookIdx(0);
                        setLookbookOpen(true);
                      }}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      Luggage Lookbook
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openCollection('Bags', 'Pocketino & Pyramid Bag')}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      Pocketino &amp; Pyramid Bag
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenInfo('about')}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      About Us
                    </button>
                  </li>
                </ul>
              </FooterAccordion>

              <FooterAccordion
                title="Customer Care"
                headingClassName="text-[13px] font-medium text-white"
                bodyClassName="mt-0 md:mt-4"
                borderClassName="border-b border-white/15"
                iconClassName="text-white"
              >
                <ul className="space-y-1 text-[12.5px] text-[#cfcbc4] md:space-y-2.5 md:text-[12px]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenInfo('contact')}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenInfo('account')}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      My Account
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenInfo('location')}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      Location
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenInfo('shipping')}
                      className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:w-auto"
                    >
                      Shipping &amp; Currencies
                    </button>
                  </li>
                  <li>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex min-h-[38px] items-center tabular-nums transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="flex min-h-[38px] items-center break-all transition-colors hover:text-[#e2bc71] md:inline-block md:min-h-0 md:break-normal"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </li>
                </ul>
              </FooterAccordion>
            </div>

            {/* Far-Right Social */}
            <div className="flex items-start lg:col-span-1 lg:justify-end">
              <a
                href="https://www.gaialuxury.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GAIA Luxury on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#e2bc71] hover:text-[#e2bc71]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Legal + Payment + App Badges Row */}
          <div className="mt-10 flex flex-col items-center gap-6 border-t border-white/12 pt-7 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-[#bab4aa] md:justify-start">
              <button
                type="button"
                onClick={() => onOpenInfo('privacy')}
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('terms')}
                className="transition-colors hover:text-white"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('shipping')}
                className="transition-colors hover:text-white"
              >
                Shipping
              </button>
              <span className="text-[#8e887e]">© 2026 Gaia Luxury. All Rights Reserved.</span>
            </div>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center md:justify-end">
              <PaymentLogos align="end" />
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#bab4aa]">Powered By</span>
                <img
                  src="/assets/gaia/fabric-logo.png"
                  alt="FABRIC"
                  className="h-7 w-7 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Cropped Bottom Brand Wordmark (Exact PF Signature Finale) */}
        <div
          aria-hidden="true"
          className="gaia-bottom-bar-safe overflow-hidden border-t border-white/8 pt-2 sm:pt-3"
        >
          <p className="font-pf-serif select-none whitespace-nowrap text-center text-[17.5vw] font-light leading-[0.82] tracking-[0.04em] text-white sm:text-[16.5vw] sm:leading-[0.78] lg:text-[15.2vw] lg:leading-[0.76]">
            Gaia Luxury
          </p>
        </div>
      </footer>

      {/* Mobile Slide-Over Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/45 animate-gaia-fade lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="flex h-full w-[86%] max-w-[340px] flex-col bg-white shadow-2xl animate-gaia-drawer-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-[58px] items-center justify-between border-b border-[#e5e0d7] px-5">
              <img
                src="/assets/gaia/gaia-logo.png"
                alt="GAIA"
                className="h-8 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center text-[#1e1b16]"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-[#f0ece4]">
                {NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.category) openCollection(item.category, item.label);
                        if (item.info) {
                          setMenuOpen(false);
                          onOpenInfo(item.info);
                        }
                      }}
                      className="flex min-h-[48px] w-full items-center justify-between text-left text-[14px] font-medium text-[#1e1b16]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-[#8c6a2e]" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 border-t border-[#e5e0d7] pt-5 text-[13px] text-[#3a342b]">
                <div className="flex items-center justify-between">
                  <span className="text-[#5e574b]">Currency</span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {(['BHD', 'AED', 'SAR', 'USD', 'EUR'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onCurrencyChange(code)}
                        className={`px-2 py-1 text-[11px] font-medium tabular-nums ${
                          currency === code
                            ? 'bg-[#231f18] text-white'
                            : 'border border-[#ded8cd] text-[#3a342b]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onLanguageToggle}
                  className="flex min-h-[42px] w-full items-center justify-between border border-[#e5e0d7] px-3.5 text-[13px] font-medium text-[#1e1b16]"
                >
                  <span>Language</span>
                  <span>{language === 'en' ? 'العربية' : 'English'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenInfo('contact');
                  }}
                  className="flex h-11 w-full items-center justify-center bg-[#231f18] text-[12px] font-medium uppercase tracking-[0.1em] text-white"
                >
                  Contact Concierge
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Slide-Over Collection Quick-Shop Drawer (Keeps Homepage 100% Pure to PF Layout) */}
      {drawerCategory && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 animate-gaia-fade"
          role="dialog"
          aria-modal="true"
          aria-label={drawerTitle}
          onClick={() => setDrawerCategory(null)}
        >
          <div
            className="flex h-full w-full max-w-[540px] flex-col bg-white shadow-2xl animate-gaia-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e5e0d7] px-6 py-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#8c6a2e]">
                  GAIA Luxury Collection
                </p>
                <h2 className="font-pf-serif mt-0.5 text-[26px] font-normal leading-tight text-[#1e1b16]">
                  {drawerTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerCategory(null)}
                aria-label="Close collection drawer"
                className="flex h-10 w-10 items-center justify-center text-[#1e1b16] hover:bg-[#f4f2ee]"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-[#ece7de] px-6 py-3">
              {(['All', 'Bags', 'Notebooks', 'Travel Luggage', 'Perfumes & Scarves', 'Headbands'] as ProductCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setDrawerCategory(cat);
                      setDrawerTitle(CATEGORY_LABELS[cat]);
                    }}
                    className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-[11px] font-medium transition-colors ${
                      drawerCategory === cat
                        ? 'bg-[#231f18] text-white'
                        : 'bg-[#f4f2ee] text-[#3a342b] hover:bg-[#e6e2da]'
                    }`}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                )
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {drawerProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setDrawerCategory(null);
                      onSelectProduct(product);
                    }}
                    className="group flex flex-col bg-[#f7f6f3] p-3.5 text-left transition-colors hover:bg-[#efeae1]"
                  >
                    <div className="flex aspect-square w-full items-center justify-center overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className={`max-h-[90%] max-w-[90%] object-contain transition-transform duration-300 group-hover:scale-105 ${
                          product.blendMultiply ? 'mix-blend-multiply' : ''
                        }`}
                      />
                    </div>
                    <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.08em] text-[#5e574b]">
                      {product.collection}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[12px] font-medium text-[#1e1b16]">
                      {product.name}
                    </p>
                    <p className="mt-1.5 text-[12px] font-semibold text-[#8c6a2e] tabular-nums">
                      {formatPrice(product.priceBhd, currency)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Carry On Suitcases Lookbook Lightbox */}
      {lookbookOpen && luggageProducts.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-gaia-fade"
          role="dialog"
          aria-modal="true"
          aria-label="Carry On Suitcases Lookbook"
          onClick={() => setLookbookOpen(false)}
        >
          <div
            className="relative w-full max-w-[820px] overflow-hidden bg-[#181512] text-white shadow-2xl animate-gaia-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLookbookOpen(false)}
              aria-label="Close lookbook"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center bg-black/50 text-white hover:bg-black/80"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#231f18]">
              <img
                src={luggageProducts[lookbookIdx]?.image}
                alt={luggageProducts[lookbookIdx]?.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() =>
                  setLookbookIdx((i) => (i - 1 + luggageProducts.length) % luggageProducts.length)
                }
                aria-label="Previous suitcase"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/45 text-white hover:bg-black/75"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLookbookIdx((i) => (i + 1) % luggageProducts.length)}
                aria-label="Next suitcase"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/45 text-white hover:bg-black/75"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#e2bc71]">
                  {lookbookIdx + 1} / {luggageProducts.length} · Carry On Suitcases
                </p>
                <h3 className="font-pf-serif mt-0.5 text-[26px] font-normal leading-tight">
                  {luggageProducts[lookbookIdx]?.name}
                </h3>
                <p className="mt-0.5 text-[13px] text-[#cfcbc4] tabular-nums">
                  {formatPrice(luggageProducts[lookbookIdx]?.priceBhd ?? 129, currency)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = luggageProducts[lookbookIdx];
                  setLookbookOpen(false);
                  if (chosen) onSelectProduct(chosen);
                }}
                className="gaia-btn h-[42px] bg-white px-7 text-[12px] font-medium text-[#1e1b16] hover:bg-[#f4ece0]"
              >
                View Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
