import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CURRENCIES,
  CurrencyCode,
  formatPrice,
  Product,
  PRODUCTS,
} from '../data/gaiaData';
import { InfoModalType } from './InfoModal';
import { PaymentLogos } from './PaymentLogos';
import { Reveal } from './Reveal';
import { FooterAccordion } from './FooterAccordion';
import { lockBodyScroll } from '../utils/scrollLock';

interface OptionFourJashanmalProps {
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

const OPTION_FOUR_HD_FILES = new Set([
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

function toOptionFourHd(src: string): string {
  const prefix = '/assets/gaia/';
  if (!src.startsWith(prefix)) return src;
  const filename = src.slice(prefix.length);
  return OPTION_FOUR_HD_FILES.has(filename) ? `${prefix}hd/${filename}` : src;
}

const HERO_SLIDES = [
  {
    id: 'hero-pocketino',
    kicker: '',
    kickerAr: '',
    titleLines: ['Pocketino'],
    titleLinesAr: ['Pocketino'],
    cta: 'SHOP NOW',
    ctaAr: 'SHOP NOW',
    image: '/assets/aistudio/image_3f19e41e.png',
    alt: 'Pocketino',
    targetId: 'jm-trending',
  },
  {
    id: 'hero-teal',
    kicker: '',
    kickerAr: '',
    titleLines: ['SHOES & BAGS'],
    titleLinesAr: ['SHOES & BAGS'],
    cta: 'SHOP HERE',
    ctaAr: 'SHOP HERE',
    image: '/assets/aistudio/image_3b163f3d.png',
    alt: 'SHOES & BAGS',
    targetId: 'jm-trending',
  },
  {
    id: 'hero-olive',
    kicker: '',
    kickerAr: '',
    titleLines: ['BEST SELLERS'],
    titleLinesAr: ['BEST SELLERS'],
    cta: 'SHOP HERE',
    ctaAr: 'SHOP HERE',
    image: '/assets/aistudio/image_077e1f0e.png',
    alt: 'BEST SELLERS',
    targetId: 'jm-new-arrivals',
  },
  {
    id: 'hero-burgundy',
    kicker: '',
    kickerAr: '',
    titleLines: ['HEADBAND'],
    titleLinesAr: ['HEADBAND'],
    cta: 'SHOP HERE',
    ctaAr: 'SHOP HERE',
    image: '/assets/aistudio/image_91847bc5.png',
    alt: 'HEADBAND',
    targetId: 'jm-best-sellers',
  },
  {
    id: 'hero-luggage',
    kicker: '',
    kickerAr: '',
    titleLines: ['TRAVEL LUGGAGE'],
    titleLinesAr: ['TRAVEL LUGGAGE'],
    cta: 'SHOP HERE',
    ctaAr: 'SHOP HERE',
    image: '/assets/aistudio/image_c1a76b9b.png',
    alt: 'TRAVEL LUGGAGE',
    targetId: 'jm-editorial-duo',
  },
];

const NAV_LINKS = [
  { label: 'New', target: 'jm-new-arrivals' },
  { label: 'Bags', target: 'jm-trending' },
  { label: 'Notebooks', target: 'jm-new-arrivals' },
  { label: 'Travel Luggage', target: 'jm-editorial-duo' },
  { label: 'Perfumes & Scarves', target: 'jm-editorial-trio' },
  { label: 'Headbands', target: 'jm-categories' },
  { label: 'Best Sellers', target: 'jm-best-sellers', accent: true },
];

const COUNTRY_LABEL: Record<CurrencyCode, string> = {
  BHD: 'Bahrain',
  AED: 'UAE',
  SAR: 'Saudi Arabia',
  QAR: 'Qatar',
  KWD: 'Kuwait',
  OMR: 'Oman',
  USD: 'United States',
  EUR: 'Europe',
};

const COLLECTIONS_WE_LOVE = [
  {
    id: 'pocketino',
    name: 'Pocketino',
    tagline: 'SHOP HERE',
    image: '/assets/gaia/hd/hero-left-pocketino.jpg',
    alt: 'Pocketino',
    productId: 'mini-pocketino-avocado',
  },
  {
    id: 'pyramid-bag',
    name: 'Pyramid Bag',
    tagline: 'SHOP HERE',
    image: '/assets/gaia/hd/editorial-pyramid-bag.jpg',
    alt: 'Pyramid Bag',
    productId: 'pyramid-micro-python',
  },
  {
    id: 'oro-parfum',
    name: 'Oro Eau de Parfum',
    tagline: 'SHOP HERE',
    image: '/assets/gaia/hd/perfume-oro.jpg',
    alt: 'Oro Eau de Parfum',
    productId: 'perfume-oro',
  },
  {
    id: 'comfy-loafers',
    name: 'Comfy Loafers',
    tagline: 'SHOP HERE',
    image: '/assets/gaia/hd/editorial-comfy-loafers.jpg',
    alt: 'Comfy Loafers',
    productId: 'mini-pocketino-avocado',
  },
  {
    id: 'headbands',
    name: 'Headband Styles',
    tagline: 'SHOP HERE',
    image: '/assets/gaia/hd/headband-matte-gold.jpg',
    alt: 'Headband Styles',
    productId: 'headband-matte-gold',
  },
  {
    id: 'silk-scarves',
    name: 'Scarves',
    tagline: 'SHOP HERE',
    image: '/assets/gaia/hd/scarf-arabesque.jpg',
    alt: 'Scarves',
    productId: 'scarf-arabesque',
  },
];

interface CarouselRowProps {
  id: string;
  title: string;
  subtitle: string;
  items: Product[];
  currency: CurrencyCode;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  badgeIds?: Set<string>;
}

function ProductCarouselRow({
  id,
  title,
  subtitle,
  items,
  currency,
  wishlist,
  onToggleWishlist,
  onSelectProduct,
  badgeIds,
}: CarouselRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(260, Math.floor(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <section id={id} className="scroll-mt-32 bg-white py-9 md:py-12">
      {/* Header Row: Centered title/subtitle + Right-aligned circular < > buttons */}
      <div className="relative mx-auto max-w-[1440px] px-4 md:px-8">
        <Reveal className="text-center">
          <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#141414] sm:text-[22px] md:text-[26px]">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-[11.5px] text-[#6d685f]">{subtitle}</p>}
        </Reveal>

        <div className="mt-3 hidden items-center justify-center gap-2 sm:absolute sm:right-8 sm:top-1/2 sm:mt-0 sm:flex sm:-translate-y-1/2">
          <button
            type="button"
            aria-label={`Previous ${title}`}
            onClick={() => scrollByStep('prev')}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6d2c9] bg-white text-[#141414] transition-colors hover:border-[#141414]"
          >
            <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
          <button
            type="button"
            aria-label={`Next ${title}`}
            onClick={() => scrollByStep('next')}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6d2c9] bg-white text-[#141414] transition-colors hover:border-[#141414]"
          >
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>
      </div>

      {/* Horizontal Peeking Card Strip (Exact Jashanmal bordered strip with smooth mobile swipe) */}
      <div className="mt-5 border-y border-[#eceae6] md:mt-6">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar gaia-snap-pad flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
        >
          {items.map((product) => {
            const isSaved = wishlist.includes(product.id);
            const showBestseller = badgeIds?.has(product.id);
            const isStudioWhite = Boolean(product.blendMultiply);

            return (
              <article
                key={product.id}
                className="group relative flex w-[68%] shrink-0 snap-start flex-col border-r border-[#eceae6] bg-white sm:w-[46%] md:w-[31%] lg:w-[28.5%]"
              >
                {/* Image Stage */}
                <div className="relative aspect-[1/1.02] w-full overflow-hidden bg-[#f8f7f5]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className={`flex h-full w-full items-center justify-center focus:outline-none ${
                      isStudioWhite ? 'p-5 md:p-8' : ''
                    }`}
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        isStudioWhite
                          ? 'max-h-[90%] max-w-[90%] object-contain mix-blend-multiply'
                          : 'h-full w-full object-cover object-center'
                      }`}
                    />
                  </button>

                  {showBestseller && (
                    <span className="pointer-events-none absolute bottom-2.5 left-2.5 bg-white px-2 py-0.5 text-[9px] font-semibold tracking-[0.06em] text-[#141414] uppercase shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                      Bestseller
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                    className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#141414] shadow-[0_1px_4px_rgba(0,0,0,0.08)] transition-opacity hover:bg-white sm:right-3 sm:top-3 sm:h-7 sm:w-7 ${
                      isSaved ? 'opacity-100' : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100'
                    }`}
                  >
                    <Heart
                      className="h-3.5 w-3.5"
                      strokeWidth={1.6}
                      fill={isSaved ? '#8c6a2e' : 'none'}
                      stroke={isSaved ? '#8c6a2e' : 'currentColor'}
                    />
                  </button>
                </div>

                {/* Centered Metadata Block */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="flex flex-1 flex-col items-center px-3.5 pb-4 pt-3 text-center focus:outline-none sm:px-4 sm:pb-5 sm:pt-3.5"
                >
                  <span className="text-[10px] font-bold tracking-[0.07em] text-[#141414] uppercase">
                    {product.collection}
                  </span>
                  <span className="mt-1 line-clamp-2 max-w-[240px] text-[12px] font-normal leading-[1.35] text-[#2a2722] transition-colors group-hover:text-[#8c6a2e]">
                    {product.name}
                  </span>
                  <span className="mt-1.5 text-[11px] font-medium text-[#8c6a2e] tabular-nums">
                    {formatPrice(product.priceBhd, currency)}
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Subtle Mobile Swipe Progress Hairline */}
      <div className="mx-auto mt-3.5 max-w-[1440px] px-4 sm:hidden">
        {(() => {
          const thumbPct = Math.max(24, 100 / Math.max(1, items.length));
          const maxShiftPct = ((100 - thumbPct) / thumbPct) * 100;
          return (
            <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#eceae6]">
              <div
                className="h-full rounded-full bg-[#141414] transition-transform duration-150 ease-out"
                style={{
                  width: `${thumbPct}%`,
                  transform: `translateX(${scrollProgress * maxShiftPct}%)`,
                }}
              />
            </div>
          );
        })()}
      </div>
    </section>
  );
}

export function OptionFourJashanmal({
  currency,
  onCurrencyChange,
  language,
  onLanguageToggle,
  bagCount,
  onOpenBag,
  onOpenInfo,
  onSelectProduct,
  pauseAutoPlay = false,
}: OptionFourJashanmalProps) {
  const [heroSlide, setHeroSlide] = useState(0);
  const heroTouchStartX = useRef<number | null>(null);
  useEffect(() => {
    if (pauseAutoPlay) return;
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [pauseAutoPlay]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const currencyRef = useRef<HTMLDivElement>(null);
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (currencyRef.current && !currencyRef.current.contains(target)) {
        setCurrencyOpen(false);
      }
      const inDesktopSearch = desktopSearchRef.current?.contains(target);
      const inMobileSearch = mobileSearchRef.current?.contains(target);
      if (!inDesktopSearch && !inMobileSearch) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    return lockBodyScroll();
  }, [mobileMenuOpen]);

  const collectionsScrollerRef = useRef<HTMLDivElement>(null);
  const [collectionsProgress, setCollectionsProgress] = useState(0);

  const hdProducts = useMemo(
    () => PRODUCTS.map((p) => ({ ...p, image: toOptionFourHd(p.image) })),
    []
  );

  const byId = useMemo(() => new Map(hdProducts.map((p) => [p.id, p])), [hdProducts]);

  const pickProducts = (ids: string[]) =>
    ids.map((id) => byId.get(id)).filter(Boolean) as Product[];

  const trendingItems = useMemo(
    () =>
      pickProducts([
        'mini-pocketino-avocado',
        'luggage-gold',
        'pyramid-micro-gold',
        'perfume-oro',
        'headband-matte-champagne',
        'notebook-croco-burgundy',
      ]),
    [byId]
  );

  const newArrivalItems = useMemo(
    () =>
      pickProducts([
        'bagscarf-feathers',
        'notebook-zebra',
        'headband-shiny-jade',
        'bagscarf-velvet',
        'notebook-croco-green',
        'bagscarf-paintings',
        'perfume-eden',
      ]),
    [byId]
  );

  const bestSellerItems = useMemo(
    () =>
      pickProducts([
        'luggage-black',
        'pyramid-micro-python',
        'luggage-pink',
        'headband-matte-burgundy',
        'perfume-arabian-knight',
        'scarf-deco',
        'luggage-silver',
      ]),
    [byId]
  );

  const trendingBadges = useMemo(
    () => new Set(['mini-pocketino-avocado', 'luggage-gold', 'pyramid-micro-gold', 'perfume-oro']),
    []
  );
  const bestSellerBadges = useMemo(
    () => new Set(['luggage-black', 'pyramid-micro-python', 'luggage-pink', 'headband-matte-burgundy']),
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return hdProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery, hdProducts]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollCollections = (direction: 'prev' | 'next') => {
    const el = collectionsScrollerRef.current;
    if (!el) return;
    const step = Math.max(300, Math.floor(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  const handleCollectionsScroll = () => {
    const el = collectionsScrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setCollectionsProgress(0);
      return;
    }
    setCollectionsProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  const handleHeroTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    heroTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleHeroTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (heroTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - heroTouchStartX.current;
    heroTouchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    } else {
      setHeroSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    }
  };

  const activeSlide = HERO_SLIDES[heroSlide];

  return (
    <div id="top-opt4" className="min-h-screen bg-white text-[#141414]">
      {/* 1. TOP SOLID BLACK BAR */}
      <div className="no-scrollbar overflow-x-auto bg-[#141414] px-4 py-1.5 text-[10px] font-medium tracking-[0.04em] whitespace-nowrap text-white/95 md:text-[10.5px]">
        <div className="mx-auto w-max text-center">
          SHOES &amp; BAGS · NOTEBOOKS · TRAVEL LUGGAGE · PERFUMES &amp; SCARVES · HEADBAND
        </div>
      </div>

      {/* 2. Utility Sub-Row (Scrolls off cleanly so sticky mobile header stays compact) */}
      <div className="border-b border-[#f0eee9] bg-white">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-end gap-3.5 px-4 text-[10.5px] whitespace-nowrap text-[#3a362f] sm:gap-5 md:px-8">
          <div ref={currencyRef} className="relative">
            <button
              type="button"
              onClick={() => setCurrencyOpen((o) => !o)}
              className="flex h-8 items-center gap-1 whitespace-nowrap transition-colors hover:text-[#8c6a2e]"
            >
              <span>{COUNTRY_LABEL[currency]}</span>
              <ChevronDown className="h-3 w-3" strokeWidth={1.6} />
            </button>
            {currencyOpen && (
              <div className="animate-gaia-panel absolute right-0 top-full z-40 mt-1 w-40 border border-[#e6e2da] bg-white py-1 shadow-lg">
                {CURRENCIES.map((cfg) => (
                  <button
                    key={cfg.code}
                    type="button"
                    onClick={() => {
                      onCurrencyChange(cfg.code);
                      setCurrencyOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-[11px] transition-colors hover:bg-[#f6f4ef] ${
                      currency === cfg.code ? 'font-semibold text-[#8c6a2e]' : 'text-[#2a2722]'
                    }`}
                  >
                    <span>{COUNTRY_LABEL[cfg.code]}</span>
                    <span className="text-[10px] text-[#6d685f]">{cfg.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenInfo('location')}
            className="hidden transition-colors hover:text-[#8c6a2e] sm:inline"
          >
            Location
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('contact')}
            className="hidden transition-colors hover:text-[#8c6a2e] sm:inline"
          >
            Support
          </button>
          <button
            type="button"
            onClick={onLanguageToggle}
            className="font-medium transition-colors hover:text-[#8c6a2e]"
          >
            {language === 'en' ? 'تغيير اللغة العربية' : 'English'}
          </button>
        </div>
      </div>

      {/* STICKY HEADER (Compact 96px max on mobile — under 15% of viewport) */}
      <header className="sticky top-0 z-30 bg-white shadow-[0_1px_0_rgba(236,234,230,0.9)]">
        {/* 3. Main Header Row: Logo Left | Wide Pill Search Center | Icons Right */}
        <div className="mx-auto flex h-[56px] max-w-[1440px] items-center justify-between gap-2 px-2.5 sm:gap-4 sm:px-4 md:h-[64px] md:px-8">
          <div className="flex items-center gap-1 sm:gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center text-[#141414] lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
            <a
              href="#top-opt4"
              className="flex shrink-0 items-center focus:outline-none"
              aria-label="GAIA Luxury Home"
            >
              <img
                src="/assets/gaia/gaia-logo.png"
                alt="GAIA Luxury"
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain sm:h-9 md:h-10"
              />
            </a>
          </div>

          {/* Center Pill Search Bar (Desktop) */}
          <div ref={desktopSearchRef} className="relative hidden max-w-[540px] flex-1 md:block">
            <div className="flex h-9 items-center rounded-full bg-[#f4f3f0] px-4 transition-colors focus-within:bg-[#eeece7] focus-within:ring-1 focus-within:ring-[#cb9f56]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search gaialuxury.com"
                className="w-full min-w-0 bg-transparent text-[12px] text-[#141414] placeholder-[#7c766b] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="mr-2 text-[#6d685f] hover:text-[#141414]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <Search className="h-3.5 w-3.5 shrink-0 text-[#524d45]" strokeWidth={1.8} />
            </div>

            {searchFocused && searchQuery.trim() && (
              <div className="animate-gaia-panel absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden border border-[#e6e2da] bg-white shadow-xl">
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-[#f2efe9]">
                    {searchResults.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onSelectProduct(p);
                          setSearchQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#f8f7f5]"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className={`h-10 w-10 shrink-0 rounded bg-[#f8f7f5] object-contain ${
                            p.blendMultiply ? 'mix-blend-multiply' : 'object-cover'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-semibold uppercase tracking-[0.04em] text-[#141414]">
                            {p.collection}
                          </p>
                          <p className="truncate text-[12px] text-[#4c473e]">{p.name}</p>
                        </div>
                        <span className="shrink-0 text-[11px] font-medium text-[#8c6a2e] tabular-nums">
                          {formatPrice(p.priceBhd, currency)}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="px-4 py-4 text-center text-[12px] text-[#6d685f]">
                    No items found for &ldquo;{searchQuery}&rdquo;
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right Utility Icons: Account | Wishlist | Bag */}
          <div className="flex items-center gap-0.5 text-[#141414] sm:gap-2">
            <button
              type="button"
              aria-label="Account"
              onClick={() => onOpenInfo('account')}
              className="flex h-11 w-10 items-center justify-center transition-colors hover:text-[#8c6a2e]"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Wishlist"
              onClick={() => scrollToSection('jm-trending')}
              className="relative flex h-11 w-10 items-center justify-center transition-colors hover:text-[#8c6a2e]"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8c6a2e] px-1 text-[9px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Shopping Bag"
              onClick={onOpenBag}
              className="relative flex h-11 w-10 items-center justify-center transition-colors hover:text-[#8c6a2e]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="absolute right-1 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#141414] px-1 text-[9px] font-semibold text-white">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* 4. Primary Category Nav Bar (Scrollable single-line strip on mobile/tablet, centered on desktop) */}
        <nav
          aria-label="Primary categories"
          className="border-t border-[#eceae6] bg-white"
        >
          <div className="no-scrollbar mx-auto flex h-10 max-w-[1440px] items-center justify-start gap-5 overflow-x-auto px-4 sm:gap-6 lg:justify-center lg:gap-8 lg:px-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollToSection(link.target)}
                className={`shrink-0 whitespace-nowrap text-[11.5px] font-medium tracking-[0.01em] transition-colors ${
                  link.accent
                    ? 'font-semibold text-[#8c6a2e] hover:text-[#141414]'
                    : 'text-[#1e1b16] hover:text-[#8c6a2e]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Mobile Pill Search Bar (In-flow right below header so sticky bar stays <= 15% viewport height) */}
      <div ref={mobileSearchRef} className="relative border-b border-[#f0eee9] bg-white px-4 py-2.5 md:hidden">
        <div className="flex h-10 items-center rounded-full bg-[#f4f3f0] px-3.5 transition-colors focus-within:bg-[#eeece7] focus-within:ring-1 focus-within:ring-[#cb9f56]">
          <Search className="mr-2 h-4 w-4 shrink-0 text-[#524d45]" strokeWidth={1.8} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchFocused(true);
            }}
            onFocus={() => setSearchFocused(true)}
            placeholder="Search gaialuxury.com"
            className="w-full min-w-0 bg-transparent text-[16px] text-[#141414] placeholder-[#7c766b] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="ml-2 p-1 text-[#6d685f] hover:text-[#141414]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {searchFocused && searchQuery.trim() && (
          <div className="animate-gaia-panel absolute left-4 right-4 top-full z-40 mt-1 max-h-[55dvh] overflow-y-auto overscroll-contain border border-[#e6e2da] bg-white shadow-xl">
            {searchResults.length > 0 ? (
              <div className="divide-y divide-[#f2efe9]">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(p);
                      setSearchQuery('');
                      setSearchFocused(false);
                    }}
                    className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-[#f8f7f5]"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className={`h-10 w-10 shrink-0 rounded bg-[#f8f7f5] object-contain ${
                        p.blendMultiply ? 'mix-blend-multiply' : 'object-cover'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold uppercase tracking-[0.04em] text-[#141414]">
                        {p.collection}
                      </p>
                      <p className="truncate text-[12px] text-[#4c473e]">{p.name}</p>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium text-[#8c6a2e] tabular-nums">
                      {formatPrice(p.priceBhd, currency)}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="px-4 py-4 text-center text-[12px] text-[#6d685f]">
                No items found for &ldquo;{searchQuery}&rdquo;
              </p>
            )}
          </div>
        )}
      </div>

      {/* Mobile Slide-In Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="animate-gaia-fade fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="animate-gaia-drawer-left relative z-10 flex w-[295px] max-w-[85vw] flex-col overflow-y-auto bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#eceae6] pb-4">
              <img
                src="/assets/gaia/gaia-logo.png"
                alt="GAIA Luxury"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center text-[#141414]"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="relative mt-5">
              <div className="flex h-10 items-center rounded-full bg-[#f4f3f0] px-3.5">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search gaialuxury.com"
                  className="w-full min-w-0 bg-transparent text-[16px] text-[#141414] placeholder-[#7c766b] focus:outline-none sm:text-[12px]"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="ml-1 text-[#6d685f]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <Search className="h-3.5 w-3.5 shrink-0 text-[#524d45]" />
                )}
              </div>
              {searchQuery.trim() && (
                <div className="mt-2 max-h-52 overflow-y-auto border border-[#e6e2da] bg-white shadow-md">
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-[#f2efe9]">
                      {searchResults.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            onSelectProduct(p);
                            setSearchQuery('');
                            setMobileMenuOpen(false);
                          }}
                          className="flex w-full items-center gap-2.5 px-3 py-2 text-left hover:bg-[#f8f7f5]"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className={`h-9 w-9 shrink-0 bg-[#f8f7f5] object-contain ${
                              p.blendMultiply ? 'mix-blend-multiply' : 'object-cover'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[11.5px] font-medium text-[#141414]">
                              {p.name}
                            </p>
                            <p className="text-[10.5px] text-[#8c6a2e] tabular-nums">
                              {formatPrice(p.priceBhd, currency)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="px-3 py-3 text-center text-[11.5px] text-[#6d685f]">
                      No items found
                    </p>
                  )}
                </div>
              )}
            </div>

            <nav className="mt-5 flex flex-col divide-y divide-[#f2efe9]">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollToSection(link.target)}
                  className={`py-3 text-left text-[13px] font-medium ${
                    link.accent ? 'text-[#8c6a2e]' : 'text-[#141414]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="mt-auto space-y-2.5 border-t border-[#eceae6] pt-4 text-[12px] text-[#5e574b]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInfo('location');
                }}
                className="block py-0.5 hover:text-[#141414]"
              >
                Location
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInfo('contact');
                }}
                className="block py-0.5 hover:text-[#141414]"
              >
                Support ({CONTACT_INFO.phone})
              </button>
              <button
                type="button"
                onClick={() => {
                  onLanguageToggle();
                  setMobileMenuOpen(false);
                }}
                className="block py-0.5 font-medium text-[#8c6a2e]"
              >
                {language === 'en' ? 'تغيير اللغة العربية' : 'English'}
              </button>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* 5. FULL-BLEED HERO BANNER (Provided 1400x505 Header Images) */}
        <section
          className="relative h-[360px] w-full touch-pan-y overflow-hidden bg-[#161412] sm:h-[420px] md:h-[470px] lg:aspect-[1400/505] lg:h-auto lg:min-h-[450px] lg:max-h-[560px]"
          onTouchStart={handleHeroTouchStart}
          onTouchEnd={handleHeroTouchEnd}
        >
          <img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.alt}
            referrerPolicy="no-referrer"
            className="animate-gaia-hero-img h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/26 to-black/14" />

          <div
            key={`copy-${activeSlide.id}`}
            className="absolute inset-x-0 bottom-5 flex flex-col items-center px-6 text-center text-white sm:bottom-10 md:bottom-12"
          >
            {(language === 'en' ? activeSlide.kicker : activeSlide.kickerAr) && (
              <p className="animate-gaia-rise text-[10.5px] font-semibold tracking-[0.14em] text-white/90 uppercase">
                {language === 'en' ? activeSlide.kicker : activeSlide.kickerAr}
              </p>
            )}
            <h1
              style={{ animationDelay: '80ms' }}
              className="animate-gaia-rise mt-1 max-w-xl text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] sm:mt-2 sm:text-[38px] lg:text-[42px]"
            >
              {(language === 'en' ? activeSlide.titleLines : activeSlide.titleLinesAr).map(
                (line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                )
              )}
            </h1>
            <button
              type="button"
              onClick={() => scrollToSection(activeSlide.targetId)}
              style={{ animationDelay: '160ms' }}
              className="animate-gaia-rise mt-4 rounded-full bg-white px-7 py-2.5 text-[11.5px] font-semibold text-[#141414] shadow-sm transition-colors hover:bg-[#f4ece0] sm:mt-5"
            >
              {language === 'en' ? activeSlide.cta : activeSlide.ctaAr}
            </button>

            {/* Pagination Dots with Comfortable Touch Hitboxes */}
            <div className="mt-3 flex items-center justify-center gap-1 sm:mt-4">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setHeroSlide(idx)}
                  className="flex h-7 items-center justify-center px-1 focus:outline-none"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      heroSlide === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CAROUSEL 1 — BEST SELLERS */}
        <ProductCarouselRow
          id="jm-trending"
          title="BEST SELLERS"
          subtitle=""
          items={trendingItems}
          currency={currency}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onSelectProduct={onSelectProduct}
          badgeIds={trendingBadges}
        />

        {/* 7. 2-COLUMN EDITORIAL FEATURE ROW (Swipeable peeking scroller on mobile) */}
        <section id="jm-editorial-duo" className="scroll-mt-28 bg-white py-5 md:scroll-mt-32 md:py-6">
          <div className="no-scrollbar gaia-snap-pad flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:grid md:grid-cols-2 md:overflow-visible md:px-0">
            {[
              {
                kicker: 'SHOP HERE',
                title: 'Comfy Loafers',
                image: '/assets/gaia/hd/editorial-comfy-loafers.jpg',
                alt: 'Comfy Loafers',
                productId: 'mini-pocketino-avocado',
              },
              {
                kicker: 'SHOP HERE',
                title: 'Pyramid Bag',
                image: '/assets/gaia/hd/editorial-pyramid-bag.jpg',
                alt: 'Pyramid Bag',
                productId: 'pyramid-micro-python',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90} className="w-[84%] shrink-0 snap-start md:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    const p = byId.get(item.productId);
                    if (p) onSelectProduct(p);
                  }}
                  className="group flex w-full flex-col text-center focus:outline-none"
                >
                  <div className="aspect-[1.12/1] w-full overflow-hidden bg-[#f5f4f0] md:aspect-[1.22/1]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-4 py-4 md:px-6 md:py-5">
                    <h3 className="text-[15px] font-semibold uppercase leading-snug tracking-[0.04em] text-[#141414] transition-colors group-hover:text-[#8c6a2e] md:text-[16px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[10px] font-semibold tracking-[0.09em] text-[#6d685f] uppercase underline underline-offset-4">
                      {item.kicker}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
            <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
          </div>
        </section>

        {/* 8. CAROUSEL 2 — Bags Scarves & GAIA NOTEBOOKS */}
        <ProductCarouselRow
          id="jm-new-arrivals"
          title="GAIA NOTEBOOKS"
          subtitle=""
          items={newArrivalItems}
          currency={currency}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onSelectProduct={onSelectProduct}
        />

        {/* 9. 3-COLUMN EDITORIAL FEATURE ROW (Swipeable peeking scroller on mobile) */}
        <section id="jm-editorial-trio" className="scroll-mt-28 bg-white py-5 md:scroll-mt-32 md:py-6">
          <div className="no-scrollbar gaia-snap-pad flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {[
              {
                kicker: 'SHOP HERE',
                title: 'CARRY ON SUITCASES',
                image: '/assets/gaia/hd/luggage-silver.jpg',
                alt: 'METALLIC SILVER SUITCASE',
                productId: 'luggage-silver',
              },
              {
                kicker: 'SHOP HERE',
                title: 'Headband Styles',
                image: '/assets/gaia/hd/headband-matte-champagne.jpg',
                alt: 'MATTE CRYSTAL CHAMPAGNE',
                productId: 'headband-matte-champagne',
              },
              {
                kicker: 'SHOP HERE',
                title: 'Oro Eau de Parfum',
                image: '/assets/gaia/hd/editorial-oro-parfum.jpg',
                alt: 'Oro Eau de Parfum',
                productId: 'perfume-oro',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90} className="w-[76%] shrink-0 snap-start md:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    const p = byId.get(item.productId);
                    if (p) onSelectProduct(p);
                  }}
                  className="group flex w-full flex-col text-center focus:outline-none"
                >
                  <div className="aspect-[1/0.96] w-full overflow-hidden bg-[#f5f4f0]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-4 py-4 md:px-5 md:py-5">
                    <h3 className="mx-auto max-w-[270px] text-[14px] font-semibold uppercase leading-snug tracking-[0.04em] text-[#141414] transition-colors group-hover:text-[#8c6a2e] md:text-[15px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[9.5px] font-semibold tracking-[0.09em] text-[#6d685f] uppercase underline underline-offset-4">
                      {item.kicker}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
            <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
          </div>
        </section>

        {/* 10. CAROUSEL 3 — CARRY ON SUITCASES */}
        <ProductCarouselRow
          id="jm-best-sellers"
          title="CARRY ON SUITCASES"
          subtitle=""
          items={bestSellerItems}
          currency={currency}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onSelectProduct={onSelectProduct}
          badgeIds={bestSellerBadges}
        />

        {/* 11. CAROUSEL 4 — Categories */}
        <section id="jm-collections" className="scroll-mt-28 bg-white py-10 md:scroll-mt-32 md:py-12">
          <div className="relative mx-auto max-w-[1440px] px-4 md:px-8">
            <Reveal className="text-center">
              <h2 className="text-[22px] font-semibold uppercase tracking-[0.04em] text-[#141414] md:text-[26px]">
                Categories
              </h2>
            </Reveal>

            <div className="mt-3 hidden items-center justify-center gap-2 sm:absolute sm:right-8 sm:top-1/2 sm:mt-0 sm:flex sm:-translate-y-1/2">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => scrollCollections('prev')}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6d2c9] bg-white text-[#141414] transition-colors hover:border-[#141414]"
              >
                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => scrollCollections('next')}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6d2c9] bg-white text-[#141414] transition-colors hover:border-[#141414]"
              >
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </div>

          <div
            ref={collectionsScrollerRef}
            onScroll={handleCollectionsScroll}
            className="no-scrollbar gaia-snap-pad mt-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 scroll-smooth sm:gap-1 sm:px-0 md:mt-6"
          >
            {COLLECTIONS_WE_LOVE.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => {
                  const p = byId.get(col.productId);
                  if (p) onSelectProduct(p);
                }}
                className="group flex w-[74%] shrink-0 snap-start flex-col text-center focus:outline-none sm:w-[46%] lg:w-[37%]"
              >
                <div className="aspect-[0.88/1] w-full overflow-hidden bg-[#f5f4f0]">
                  <img
                    src={col.image}
                    alt={col.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
                <div className="px-4 py-4">
                  <p className="text-[12.5px] font-bold tracking-[0.06em] text-[#141414] uppercase transition-colors group-hover:text-[#8c6a2e]">
                    {col.name}
                  </p>
                  <p className="mx-auto mt-1 text-[10px] font-medium tracking-[0.08em] text-[#5e5a52] underline underline-offset-4">
                    {col.tagline}
                  </p>
                </div>
              </button>
            ))}
            <div className="w-2 shrink-0 sm:hidden" aria-hidden="true" />
          </div>

          {/* Subtle Mobile Swipe Progress Hairline */}
          <div className="mx-auto mt-1 max-w-[1440px] px-4 sm:hidden">
            {(() => {
              const thumbPct = Math.max(24, 100 / COLLECTIONS_WE_LOVE.length);
              const maxShiftPct = ((100 - thumbPct) / thumbPct) * 100;
              return (
                <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#eceae6]">
                  <div
                    className="h-full rounded-full bg-[#141414] transition-transform duration-150 ease-out"
                    style={{
                      width: `${thumbPct}%`,
                      transform: `translateX(${collectionsProgress * maxShiftPct}%)`,
                    }}
                  />
                </div>
              );
            })()}
          </div>
        </section>

        {/* 12. CENTERED BRAND LOGO + VERBATIM CONTACT */}
        <section className="bg-[#f6f5f3] px-6 py-14 text-center md:py-16">
          <Reveal className="mx-auto max-w-[780px]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#e6e0d5]">
              <img
                src="/assets/gaia/gaia-emblem.png"
                alt="GAIA"
                referrerPolicy="no-referrer"
                className="h-8 w-8 object-contain"
              />
            </div>
            <h2 className="mt-5 text-[20px] font-semibold uppercase tracking-[0.04em] text-[#141414] md:text-[23px]">
              Get In Touch
            </h2>
            <p className="mt-2 text-[13px] text-[#545049] tabular-nums">
              {CONTACT_INFO.phone}
            </p>
            <p className="mt-1 text-[13px] text-[#545049]">{CONTACT_INFO.email}</p>
          </Reveal>
        </section>

        {/* 14. 3-COLUMN EDGE-TO-EDGE CATEGORY POSTER CARDS (Swipeable peeking scroller on mobile) */}
        <section id="jm-categories" className="scroll-mt-28 bg-white py-3 md:scroll-mt-32 md:py-2">
          <div className="no-scrollbar gaia-snap-pad flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 md:grid md:grid-cols-3 md:gap-1.5 md:overflow-visible md:px-0">
            {[
              {
                label: 'Headbands',
                image: '/assets/gaia/hd/headband-shiny-jade.jpg',
                alt: 'GAIA crystal headbands',
                productId: 'headband-shiny-jade',
                posClass: 'object-center',
              },
              {
                label: 'Handbags',
                image: '/assets/gaia/hd/hero-right-pocketino.jpg',
                alt: 'GAIA Pocketino handbags',
                productId: 'mini-pocketino-avocado',
                posClass: 'object-[62%_center]',
              },
              {
                label: 'Fragrance',
                image: '/assets/gaia/hd/perfume-oro.jpg',
                alt: 'GAIA fine perfumes',
                productId: 'perfume-oro',
                posClass: 'object-center',
              },
            ].map((cat, idx) => (
              <Reveal key={cat.label} delay={idx * 90} className="w-[78%] shrink-0 snap-start md:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    const p = byId.get(cat.productId);
                    if (p) onSelectProduct(p);
                  }}
                  className="group relative block aspect-[1/1.05] w-full overflow-hidden bg-[#1e1b16] focus:outline-none"
                >
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${cat.posClass}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <span className="absolute inset-x-0 bottom-6 text-center text-[22px] font-semibold uppercase tracking-[0.04em] text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 md:bottom-7 md:text-[28px]">
                    {cat.label}
                  </span>
                </button>
              </Reveal>
            ))}
            <div className="w-2 shrink-0 md:hidden" aria-hidden="true" />
          </div>
        </section>
      </main>

      {/* 15. MINIMALIST 3-COLUMN FOOTER (+ / - Accordions on Mobile, Centered 3-Col on Desktop) */}
      <footer className="bg-[#f6f5f3] pt-10 text-[#141414] md:pt-14">
        <Reveal className="mx-auto flex max-w-[1280px] flex-col px-6 pb-10 md:grid md:grid-cols-12 md:gap-12 md:px-10 md:pb-14 md:text-center">
          {/* Brand Logo + App Store / Google Play Badges (Top on mobile, center column on desktop) */}
          <div className="order-1 mb-6 flex flex-col items-center md:order-2 md:col-span-6 md:mb-0">
            <img
              src="/assets/gaia/gaia-logo.png"
              alt="GAIA"
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain"
            />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                aria-label="Download on the App Store"
                className="transition-opacity hover:opacity-85"
              >
                <img
                  src="/assets/gaia/badge-app-store.png"
                  alt="Download on the App Store"
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto object-contain"
                />
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                aria-label="Get it on Google Play"
                className="transition-opacity hover:opacity-85"
              >
                <img
                  src="/assets/gaia/badge-google-play.png"
                  alt="Get it on Google Play"
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto object-contain"
                />
              </button>
            </div>

            {/* Desktop-only Get In Touch inside center column */}
            <div className="hidden md:block">
              <h3 className="mt-6 text-[11px] font-semibold tracking-[0.02em] text-[#141414]">
                Get In Touch
              </h3>
              <div className="mt-2 space-y-1 text-[11.5px] text-[#57534c]">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="block tabular-nums transition-colors hover:text-[#141414]"
                >
                  {CONTACT_INFO.phone}
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="block transition-colors hover:text-[#141414]"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Left Column: Categories */}
          <FooterAccordion
            title="Categories"
            className="order-2 border-t border-[#e5e1d8] md:order-1 md:col-span-3 md:border-t-0"
            headingClassName="text-[12px] font-semibold tracking-[0.02em] text-[#141414] md:text-[11px]"
            bodyClassName="mt-0 md:mt-4"
            desktopAlign="center"
          >
            <ul className="space-y-1 text-[13px] text-[#57534c] md:space-y-2 md:text-[11px]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('jm-trending')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Shoes &amp; bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('jm-new-arrivals')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Notebooks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('jm-editorial-trio')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Perfumes &amp; Scarves
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('jm-categories')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Headbands
                </button>
              </li>
            </ul>
          </FooterAccordion>

          {/* Right Column: General */}
          <FooterAccordion
            title="General"
            className="order-3 md:col-span-3"
            headingClassName="text-[12px] font-semibold tracking-[0.02em] text-[#141414] md:text-[11px]"
            bodyClassName="mt-0 md:mt-4"
            desktopAlign="center"
          >
            <ul className="space-y-1 text-[13px] text-[#57534c] md:space-y-2 md:text-[11px]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('about')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('location')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Location
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('terms')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('contact')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#141414] md:inline-block md:min-h-0 md:w-auto md:text-center"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </FooterAccordion>

          {/* Mobile-only Get In Touch Accordion */}
          <div className="order-4 md:hidden">
            <FooterAccordion
              title="Get In Touch"
              headingClassName="text-[12px] font-semibold tracking-[0.02em] text-[#141414]"
              bodyClassName="mt-0"
            >
              <div className="space-y-1 text-[13px] text-[#57534c]">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex min-h-[38px] items-center tabular-nums transition-colors hover:text-[#141414]"
                >
                  {CONTACT_INFO.phone}
                </a>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="flex min-h-[38px] items-center break-all transition-colors hover:text-[#141414]"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </FooterAccordion>
          </div>
        </Reveal>

        {/* Bottom Utility Row: Legal + All 8 Full-Color Payment Logos */}
        <div className="border-t border-[#e7e4de] bg-white">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-4 text-[10.5px] text-[#5e5a52] md:flex-row md:px-8 md:py-3.5 md:text-[10px]">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <span>{CONTACT_INFO.location}</span>
              <button
                type="button"
                onClick={() => onOpenInfo('privacy')}
                className="hover:text-[#141414]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('terms')}
                className="hover:text-[#141414]"
              >
                Terms &amp; Conditions
              </button>
            </div>
            <PaymentLogos align="end" />
          </div>
        </div>

        {/* Original Solid Black Copyright Bar with Circular FABRIC Logo */}
        <div className="gaia-bottom-bar-safe bg-[#141414] text-white">
          <div className="relative mx-auto flex min-h-[56px] max-w-[1440px] flex-col items-center justify-center gap-2.5 px-5 py-4 md:px-10">
            <p className="text-center text-[11.5px] font-medium tracking-[0.01em] text-white/95 sm:text-[12px]">
              © 2026 Gaia Luxury. All Rights Reserved.
            </p>
            <div className="flex items-center gap-2.5 lg:absolute lg:right-16 lg:top-1/2 lg:-translate-y-1/2">
              <span className="text-[11.5px] font-semibold text-white/95">Powered By</span>
              <img
                src="/assets/gaia/fabric-logo.png"
                alt="FABRIC"
                referrerPolicy="no-referrer"
                className="h-8 w-8 object-contain md:h-9 md:w-9"
              />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
