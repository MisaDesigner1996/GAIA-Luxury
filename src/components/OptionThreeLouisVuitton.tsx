import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  Globe,
  Heart,
  Menu,
  MessageCircle,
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
  ProductCategory,
  PRODUCTS,
} from '../data/gaiaData';
import type { InfoModalType } from './InfoModal';
import { Reveal } from './Reveal';
import { PaymentLogos } from './PaymentLogos';
import { HeroBannerSlider } from './HeroBannerSlider';
import { FooterAccordion } from './FooterAccordion';
import { lockBodyScroll } from '../utils/scrollLock';

interface OptionThreeProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  language: 'en' | 'ar';
  onLanguageToggle: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenInfo: (type: InfoModalType) => void;
  onSelectProduct: (product: Product) => void;
}

const OPTION_THREE_HD_FILES = new Set([
  'bagscarf-feathers.jpg',
  'bagscarf-paintings.jpg',
  'bagscarf-velvet.jpg',
  'best-mini-pocketino.jpg',
  'best-pyramid-gold.jpg',
  'best-pyramid-python.jpg',
  'editorial-comfy-loafers.jpg',
  'editorial-oro-parfum.jpg',
  'editorial-pyramid-bag.jpg',
  'headband-matte-blue.jpg',
  'headband-matte-burgundy.jpg',
  'headband-matte-champagne.jpg',
  'headband-matte-gold.jpg',
  'headband-shiny-jade.jpg',
  'hero-right-pocketino.jpg',
  'luggage-black.jpg',
  'luggage-gold.jpg',
  'luggage-pink.jpg',
  'notebook-burgundy.jpg',
  'perfume-arabian-knight.jpg',
  'perfume-eden.jpg',
  'perfume-oro.jpg',
  'perfume-warrior-queen.jpg',
  'scarf-arabesque.jpg',
  'scarf-chain.jpg',
  'scarf-deco.jpg',
]);

function toOptionThreeHd(src: string): string {
  const prefix = '/assets/gaia/';
  if (!src.startsWith(prefix)) return src;
  const filename = src.slice(prefix.length);
  return OPTION_THREE_HD_FILES.has(filename) ? `${prefix}hd/${filename}` : src;
}

export function OptionThreeLouisVuitton({
  currency,
  onCurrencyChange,
  language,
  onLanguageToggle,
  bagCount,
  onOpenBag,
  onOpenInfo,
  onSelectProduct,
}: OptionThreeProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const byId = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    return lockBodyScroll();
  }, [menuOpen]);

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectProductHd = (product: Product) => {
    onSelectProduct({ ...product, image: toOptionThreeHd(product.image) });
  };

  const openFirstInCategory = (category: ProductCategory) => {
    if (category === 'All') {
      selectProductHd(PRODUCTS[0]);
      return;
    }
    const found = PRODUCTS.find((p) => p.category === category);
    if (found) selectProductHd(found);
  };

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  const houseCreations: { label: string; image: string; blend?: boolean; productId: string }[] = [
    {
      label: "Women's Bags",
      image: '/assets/gaia/hd/best-mini-pocketino.jpg',
      blend: true,
      productId: 'mini-pocketino-avocado',
    },
    {
      label: 'GAIA Notebooks',
      image: '/assets/gaia/hd/notebook-burgundy.jpg',
      blend: true,
      productId: 'notebook-croco-burgundy',
    },
    {
      label: 'Bags Scarves',
      image: '/assets/gaia/hd/bagscarf-feathers.jpg',
      productId: 'bagscarf-feathers',
    },
    {
      label: 'Perfumes',
      image: '/assets/gaia/hd/perfume-oro.jpg',
      productId: 'perfume-oro',
    },
    {
      label: 'Travel',
      image: '/assets/gaia/hd/luggage-gold.jpg',
      productId: 'luggage-gold',
    },
    {
      label: 'Comfy Loafers',
      image: '/assets/gaia/hd/editorial-comfy-loafers.jpg',
      productId: 'mini-pocketino-avocado',
    },
    {
      label: 'Pyramid Micro Bags',
      image: '/assets/gaia/hd/best-pyramid-gold.jpg',
      blend: true,
      productId: 'pyramid-micro-gold',
    },
    {
      label: 'Crystal Headbands',
      image: '/assets/gaia/hd/headband-matte-champagne.jpg',
      productId: 'headband-matte-champagne',
    },
  ];

  const bagCollection = [
    'mini-pocketino-avocado',
    'pyramid-micro-gold',
    'pyramid-micro-python',
    'luggage-gold',
  ]
    .map((id) => byId.get(id))
    .filter(Boolean) as Product[];

  const perfumeCollection = [
    'perfume-oro',
    'perfume-arabian-knight',
    'perfume-eden',
    'perfume-warrior-queen',
  ]
    .map((id) => byId.get(id))
    .filter(Boolean) as Product[];

  const accessoryCollection = [
    'scarf-arabesque',
    'scarf-chain',
    'bagscarf-feathers',
    'headband-shiny-jade',
  ]
    .map((id) => byId.get(id))
    .filter(Boolean) as Product[];

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const renderProductCard = (product: Product, index: number) => {
    const isSaved = wishlistIds.includes(product.id);
    return (
      <Reveal key={product.id} delay={index * 70} className="w-[68%] shrink-0 snap-start sm:w-[46%] md:w-auto">
        <div className="group flex flex-col">
          <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-gradient-to-b from-[#e5e2dc] to-[#f3f1ec]">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save creation'}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center text-[#1c1914] transition-transform duration-200 hover:scale-110"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isSaved ? 'fill-[#cb9f56] text-[#cb9f56]' : ''
                }`}
                strokeWidth={1.35}
              />
            </button>
            <button
              type="button"
              onClick={() => selectProductHd(product)}
              className="flex h-full w-full items-center justify-center p-6 focus:outline-none md:p-8"
              aria-label={`View ${product.name}`}
            >
              <img
                src={toOptionThreeHd(product.image)}
                alt={product.name}
                referrerPolicy="no-referrer"
                className={`max-h-[86%] max-w-[86%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
                  product.blendMultiply ? 'mix-blend-multiply' : ''
                }`}
              />
            </button>
          </div>
          <button
            type="button"
            onClick={() => selectProductHd(product)}
            className="mt-3 text-left focus:outline-none"
          >
            <p className="text-[12.5px] font-normal leading-snug text-[#1c1914] transition-colors group-hover:text-[#8c6a2e]">
              {product.name}
            </p>
            <p className="mt-1 text-[11.5px] text-[#5e574b] tabular-nums">
              {formatPrice(product.priceBhd, currency)}
            </p>
          </button>
        </div>
      </Reveal>
    );
  };

  const headerSolid = scrolled || searchOpen;

  return (
    <div id="top-opt3" className="min-h-screen bg-white text-[#1c1914]">
      {/* 1. EXACT LV OVERLAY HEADER — Transparent over Hero, Solid Crisp White on Scroll */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          headerSolid
            ? 'border-b border-[#e8e5df] bg-white/98 text-[#1c1914] shadow-sm backdrop-blur-sm'
            : 'bg-gradient-to-b from-black/45 to-transparent text-white'
        }`}
      >
        <div className="mx-auto grid h-[60px] max-w-[1440px] grid-cols-3 items-center px-3.5 sm:h-[66px] sm:px-5 md:px-9">
          {/* Left: Menu + Search */}
          <div className="flex items-center gap-2 text-[12px] font-normal tracking-[0.04em] sm:gap-5 md:gap-7">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 min-w-[38px] items-center justify-center gap-2 transition-opacity hover:opacity-75 sm:h-auto sm:min-w-0 sm:justify-start"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span className="hidden sm:inline">Menu</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Toggle search"
              className="flex h-10 min-w-[38px] items-center justify-center gap-2 transition-opacity hover:opacity-75 sm:h-auto sm:min-w-0 sm:justify-start"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          {/* Center: Original GAIA Logo / Maison Wordmark */}
          <div className="flex justify-center">
            <a
              href="#top-opt3"
              aria-label="GAIA Luxury Home"
              className="flex items-center gap-2.5 transition-opacity hover:opacity-85"
            >
              <img
                src="/assets/gaia/gaia-logo.png"
                alt="GAIA Luxury"
                className={`h-8 w-auto object-contain transition-all duration-300 sm:h-9 md:h-10 ${
                  headerSolid ? '' : 'brightness-[1.35] drop-shadow-sm'
                }`}
              />
            </a>
          </div>

          {/* Right: Contact us + Icons */}
          <div className="flex items-center justify-end gap-4 text-[12px] font-normal md:gap-5">
            <button
              type="button"
              onClick={() => onOpenInfo('contact')}
              className="hidden whitespace-nowrap transition-opacity hover:opacity-75 md:inline-block"
            >
              Contact us
            </button>
            <button
              type="button"
              onClick={() => {
                if (wishlistIds.length > 0) {
                  const first = byId.get(wishlistIds[0]);
                  if (first) selectProductHd(first);
                } else {
                  onOpenInfo('about');
                }
              }}
              aria-label={`Saved items (${wishlistIds.length})`}
              className="hidden items-center transition-opacity hover:opacity-75 sm:inline-flex"
            >
              <Heart className="h-[16px] w-[16px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('account')}
              aria-label="My Account"
              className="hidden items-center transition-opacity hover:opacity-75 sm:inline-flex"
            >
              <User className="h-[16px] w-[16px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag (${bagCount})`}
              className="flex h-10 min-w-[40px] items-center justify-end gap-1 transition-opacity hover:opacity-75 sm:h-auto sm:min-w-0"
            >
              <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={1.5} />
              <span className="text-[11px] tabular-nums">{bagCount}</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Panel */}
        {searchOpen && (
          <div className="max-h-[calc(100dvh-60px)] overflow-y-auto border-t border-[#e8e5df] bg-white px-4 py-5 text-[#1c1914] shadow-lg animate-gaia-panel sm:max-h-[calc(100dvh-66px)] sm:px-5 sm:py-6 md:px-9">
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center border-b border-[#1c1914] pb-2.5">
                <Search className="h-4 w-4 shrink-0 text-[#5e574b]" strokeWidth={1.5} />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Pocketino, Pyramid Bag, Oro Parfum, Suitcases, Headbands..."
                  className="w-full min-w-0 bg-transparent px-3 text-[16px] text-[#1c1914] placeholder:text-[#857d70] focus:outline-none sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="p-1 text-[#5e574b] hover:text-[#1c1914]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {searchMatches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      selectProductHd(p);
                      setSearchOpen(false);
                    }}
                    className="group text-left"
                  >
                    <div className="flex aspect-square items-center justify-center bg-[#f4f2ee] p-3">
                      <img
                        src={toOptionThreeHd(p.image)}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className={`max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
                          p.blendMultiply ? 'mix-blend-multiply' : ''
                        }`}
                      />
                    </div>
                    <p className="mt-2 truncate text-xs text-[#1c1914]">{p.name}</p>
                    <p className="text-[11px] text-[#8c6a2e] tabular-nums">
                      {formatPrice(p.priceBhd, currency)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 2. FULL-BLEED CINEMATIC HERO (Provided Header Images) */}
        <section className="relative h-[380px] w-full overflow-hidden bg-[#1e1a15] sm:h-[440px] md:h-[500px] lg:aspect-[1400/505] lg:h-auto lg:min-h-[480px] lg:max-h-[600px]">
          <HeroBannerSlider dotsPositionClass="bottom-4" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/68 via-black/18 to-black/28" />

          <div className="absolute inset-x-0 bottom-11 z-10 flex flex-col items-center px-6 text-center text-white md:bottom-12">
            <h1 className="font-sans text-[30px] font-normal uppercase tracking-[0.06em] md:text-[40px] animate-gaia-rise">
              Pocketino
            </h1>
            <button
              type="button"
              onClick={() => openFirstInCategory('Bags')}
              style={{ animationDelay: '140ms' }}
              className="gaia-link-underline mt-3 text-[12px] font-normal tracking-[0.06em] text-white animate-gaia-rise"
            >
              SHOP NOW
            </button>
          </div>
        </section>

        {/* 3. EXACT LV 4×2 GRID */}
        <section className="mx-auto max-w-[1340px] px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-24">
          <Reveal>
            <h2 className="text-center font-sans text-[22px] font-normal uppercase tracking-[0.05em] text-[#1c1914] sm:text-[24px] md:text-[30px]">
              Categories
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:mt-12 sm:gap-x-5 sm:gap-y-9 md:grid-cols-4 md:gap-x-6">
            {houseCreations.map((item, idx) => {
              const p = byId.get(item.productId);
              return (
                <Reveal key={item.label} delay={(idx % 4) * 65}>
                  <button
                    type="button"
                    onClick={() => p && selectProductHd(p)}
                    className="group flex w-full flex-col items-center text-center focus:outline-none"
                  >
                    <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-[#f8f7f4] p-3.5 transition-colors duration-300 group-hover:bg-[#f2efe8] sm:p-5">
                      <img
                        src={item.image}
                        alt={item.label}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                          item.blend
                            ? 'object-contain p-2 mix-blend-multiply sm:p-3'
                            : 'object-cover object-center'
                        }`}
                      />
                    </div>
                    <span className="mt-3 text-[11.5px] font-normal text-[#1c1914] transition-colors group-hover:text-[#8c6a2e] sm:mt-3.5 sm:text-[12px]">
                      {item.label}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 4. CAMPAIGN BANNER 1 + 4-CARD BAGS GRID + PILL BUTTONS */}
        <section className="w-full">
          <Reveal>
            <div className="relative h-[280px] w-full overflow-hidden bg-[#231f18] sm:h-[380px] md:h-[520px] lg:h-[600px]">
              <img
                src="/assets/gaia/hd/hero-right-pocketino.jpg"
                alt="Pocketino campaign editorial"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          <div className="mx-auto max-w-[1340px] px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-16">
            <Reveal>
              <div className="text-center">
                <h2 className="font-sans text-[22px] font-normal tracking-[-0.01em] text-[#1c1914] sm:text-[24px] md:text-[30px]">
                  BEST SELLERS
                </h2>
              </div>
            </Reveal>

            <div className="no-scrollbar gaia-snap-pad -mx-4 mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 sm:-mx-6 sm:mt-8 sm:gap-4 sm:px-6 md:mx-0 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
              {bagCollection.map((product, idx) => renderProductCard(product, idx))}
              <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openFirstInCategory('Bags')}
                className="rounded-full border border-[#1c1914] px-7 py-2.5 text-[12px] font-normal text-[#1c1914] transition-colors duration-200 hover:bg-[#1c1914] hover:text-white"
              >
                SHOES &amp; BAGS
              </button>
              <button
                type="button"
                onClick={() => openFirstInCategory('Travel Luggage')}
                className="rounded-full border border-[#1c1914] px-7 py-2.5 text-[12px] font-normal text-[#1c1914] transition-colors duration-200 hover:bg-[#1c1914] hover:text-white"
              >
                TRAVEL LUGGAGE
              </button>
            </div>
          </div>
        </section>

        {/* 5. CAMPAIGN BANNER 2 — FRAGRANCE + 4-CARD PERFUME GRID */}
        <section className="w-full pt-4">
          <Reveal>
            <div className="relative h-[280px] w-full overflow-hidden bg-[#2b2117] sm:h-[380px] md:h-[500px] lg:h-[580px]">
              <img
                src="/assets/gaia/hd/editorial-oro-parfum.jpg"
                alt="GAIA Oro Eau de Parfum campaign"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          <div className="mx-auto max-w-[1340px] px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-16">
            <Reveal>
              <div className="text-center">
                <h2 className="font-sans text-[22px] font-normal uppercase tracking-[0.05em] text-[#1c1914] sm:text-[24px] md:text-[30px]">
                  Premium Perfumes
                </h2>
              </div>
            </Reveal>

            <div className="no-scrollbar gaia-snap-pad -mx-4 mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 sm:-mx-6 sm:mt-8 sm:gap-4 sm:px-6 md:mx-0 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
              {perfumeCollection.map((product, idx) => renderProductCard(product, idx))}
              <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => openFirstInCategory('Perfumes & Scarves')}
                className="rounded-full border border-[#1c1914] px-8 py-2.5 text-[12px] font-normal text-[#1c1914] transition-colors duration-200 hover:bg-[#1c1914] hover:text-white"
              >
                PERFUMES &amp; SCARVES
              </button>
            </div>
          </div>
        </section>

        {/* 6. CAMPAIGN BANNER 3 — SCARVES & HEADBANDS + 4-CARD GRID */}
        <section className="w-full pt-4">
          <Reveal>
            <div className="relative h-[280px] w-full overflow-hidden bg-[#f4efe7] sm:h-[380px] md:h-[500px] lg:h-[580px]">
              <img
                src="/assets/gaia/hd/bagscarf-paintings.jpg"
                alt="GAIA Paintings Silk Scarf editorial"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          <div className="mx-auto max-w-[1340px] px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-16">
            <Reveal>
              <div className="text-center">
                <h2 className="font-sans text-[22px] font-normal uppercase tracking-[0.05em] text-[#1c1914] sm:text-[24px] md:text-[30px]">
                  Headband Styles
                </h2>
              </div>
            </Reveal>

            <div className="no-scrollbar gaia-snap-pad -mx-4 mt-7 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 sm:-mx-6 sm:mt-8 sm:gap-4 sm:px-6 md:mx-0 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
              {accessoryCollection.map((product, idx) => renderProductCard(product, idx))}
              <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => openFirstInCategory('Headbands')}
                className="rounded-full border border-[#1c1914] px-8 py-2.5 text-[12px] font-normal text-[#1c1914] transition-colors duration-200 hover:bg-[#1c1914] hover:text-white"
              >
                HEADBAND
              </button>
            </div>
          </div>
        </section>

        {/* 7. "THE HOUSE OF GAIA LUXURY" — 3-COLUMN EDITORIAL STRIP (Exact LV Maison Section) */}
        <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <div className="mx-auto max-w-xl text-center">
              <h2 className="font-sans text-[26px] font-normal uppercase tracking-[0.05em] text-[#1c1914] md:text-[32px]">
                The House of GAIA Luxury
              </h2>
              <p className="mt-3 text-[12.5px] leading-relaxed text-[#5e574b]">
                Originating in the Kingdom of Bahrain and inspired by Gaia, the mother of Earth —
                uniting architectural structure, strength, and timeless femininity.
              </p>
            </div>
          </Reveal>

          <div className="no-scrollbar gaia-snap-pad -mx-6 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0">
            <Reveal delay={0} className="w-[78%] shrink-0 snap-start md:w-auto">
              <button
                type="button"
                onClick={() => onOpenInfo('about')}
                className="group flex w-full flex-col items-center text-center focus:outline-none"
              >
                <div className="aspect-[3/3.9] w-full overflow-hidden bg-[#f4f2ee]">
                  <img
                    src="/assets/gaia/hd/editorial-comfy-loafers.jpg"
                    alt="History of GAIA Luxury"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-[13px] font-normal text-[#1c1914]">History of the House</p>
                <span className="gaia-link-underline mt-1 text-[11px] text-[#5e574b]">Explore</span>
              </button>
            </Reveal>

            <Reveal delay={90} className="w-[78%] shrink-0 snap-start md:w-auto">
              <button
                type="button"
                onClick={() => openFirstInCategory('Travel Luggage')}
                className="group flex w-full flex-col items-center text-center focus:outline-none"
              >
                <div className="aspect-[3/3.9] w-full overflow-hidden bg-[#1e1b16]">
                  <img
                    src="/assets/gaia/hd/luggage-black.jpg"
                    alt="GAIA Luxury Travel & Luggage"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-[13px] font-normal text-[#1c1914]">Travel &amp; Luggage</p>
                <span className="gaia-link-underline mt-1 text-[11px] text-[#5e574b]">
                  Discover
                </span>
              </button>
            </Reveal>

            {/* Exact LV Bold Typographic Editorial Poster Tile */}
            <Reveal delay={180} className="w-[78%] shrink-0 snap-start md:w-auto">
              <button
                type="button"
                onClick={() => onOpenInfo('location')}
                className="group flex w-full flex-col items-center text-center focus:outline-none"
              >
                <div className="flex aspect-[3/3.9] w-full flex-col items-start justify-center bg-[#faf9f6] px-6 text-left transition-colors duration-300 group-hover:bg-[#f4ece0] sm:px-8 md:px-10">
                  <span className="text-[28px] font-bold leading-[0.96] tracking-[-0.03em] text-[#1c1914] sm:text-[36px] md:text-[42px]">
                    GAIA
                    <br />
                    LUXURY
                    <br />
                    BAHRAIN
                  </span>
                  <span className="mt-3 text-[11px] font-semibold tracking-[0.16em] text-[#8c6a2e] uppercase sm:text-[12px]">
                    Seef Atelier
                  </span>
                </div>
                <p className="mt-4 text-[13px] font-normal text-[#1c1914]">Kingdom of Bahrain</p>
                <span className="gaia-link-underline mt-1 text-[11px] text-[#5e574b]">
                  Visit boutique
                </span>
              </button>
            </Reveal>
            <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
          </div>
        </section>
      </main>

      {/* 8. EXACT LV MINIMALIST 4-COLUMN FOOTER (+ / - Accordions on Mobile) */}
      <footer className="border-t border-[#e8e5df] bg-white pt-8 text-[#1c1914] md:pt-14">
        <div className="mx-auto max-w-[1340px] px-5 pb-12 sm:px-6 md:px-10">
          <div className="flex flex-col md:grid md:grid-cols-4 md:gap-10">
            <FooterAccordion
              title="Help"
              headingClassName="text-[10.5px] font-semibold tracking-[0.12em] text-[#5e574b] uppercase"
              bodyClassName="mt-0 md:mt-5"
              borderClassName="border-b border-[#e8e5df]"
              iconClassName="text-[#1c1914]"
            >
              <ul className="space-y-1.5 text-[13px] leading-relaxed text-[#3a342b] md:space-y-3 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="flex min-h-[36px] items-center underline underline-offset-2 hover:text-[#8c6a2e] md:inline-block md:min-h-0"
                  >
                    Contact us
                  </button>
                  <p className="mt-1 text-[12px] text-[#5e574b] md:mt-1.5 md:text-[11.5px]">
                    Our Client Advisors will be delighted to assist you on{' '}
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="tabular-nums underline underline-offset-2 hover:text-[#1c1914]"
                    >
                      {CONTACT_INFO.phone}
                    </a>{' '}
                    or on{' '}
                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-[#1c1914]"
                    >
                      WhatsApp
                    </a>
                    .
                  </p>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('shipping')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Shipping &amp; Currencies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('location')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Location
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Categories"
              headingClassName="text-[10.5px] font-semibold tracking-[0.12em] text-[#5e574b] uppercase"
              bodyClassName="mt-0 md:mt-5"
              borderClassName="border-b border-[#e8e5df]"
              iconClassName="text-[#1c1914]"
            >
              <ul className="space-y-1 text-[13px] text-[#3a342b] md:space-y-3 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => openFirstInCategory('Bags')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Shoes &amp; Bags
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openFirstInCategory('Notebooks')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Notebooks
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openFirstInCategory('Travel Luggage')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Travel Luggage
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openFirstInCategory('Perfumes & Scarves')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Perfumes &amp; Scarves
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openFirstInCategory('Headbands')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Headbands
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="About GAIA Luxury"
              headingClassName="text-[10.5px] font-semibold tracking-[0.12em] text-[#5e574b] uppercase"
              bodyClassName="mt-0 md:mt-5"
              borderClassName="border-b border-[#e8e5df]"
              iconClassName="text-[#1c1914]"
            >
              <ul className="space-y-1 text-[13px] text-[#3a342b] md:space-y-3 md:text-[12px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('about')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('account')}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    My Account
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenBag}
                    className="flex min-h-[38px] w-full items-center text-left hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:w-auto"
                  >
                    Shopping Cart
                  </button>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="flex min-h-[38px] items-center break-all hover:text-[#8c6a2e] md:inline-block md:min-h-0 md:break-normal"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Connect"
              headingClassName="text-[10.5px] font-semibold tracking-[0.12em] text-[#5e574b] uppercase"
              bodyClassName="mt-0 md:mt-5"
              borderClassName="border-b border-[#e8e5df]"
              iconClassName="text-[#1c1914]"
            >
              <p className="text-[12px] leading-relaxed text-[#5e574b]">
                <button
                  type="button"
                  onClick={() => setNewsletterOpen((v) => !v)}
                  className="text-[#1c1914] underline underline-offset-2 hover:text-[#8c6a2e]"
                >
                  Sign up
                </button>{' '}
                for GAIA Luxury updates and receive news on new collections and private Bahrain
                releases.
              </p>

              {subscribed ? (
                <p className="mt-3 text-[11.5px] font-medium text-[#8c6a2e]">
                  Thank you for subscribing.
                </p>
              ) : (
                newsletterOpen && (
                  <form onSubmit={handleSubscribe} className="mt-3 flex gap-2 animate-gaia-panel">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      className="h-10 min-w-0 flex-1 border-b border-[#1c1914] bg-transparent px-1 text-[16px] focus:outline-none md:h-9 md:text-xs"
                    />
                    <button
                      type="submit"
                      className="h-10 shrink-0 px-3 text-[11px] font-medium uppercase tracking-[0.1em] text-[#1c1914] hover:text-[#8c6a2e] md:h-9"
                    >
                      Join
                    </button>
                  </form>
                )
              )}

              {/* Original App Store & Google Play Store Badges */}
              <div className="mt-6 hidden items-center gap-2.5 md:flex">
                <a
                  href="https://www.gaialuxury.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download on the App Store"
                  className="inline-block transition-opacity hover:opacity-80"
                >
                  <img
                    src="/assets/gaia/badge-app-store.png"
                    alt="Download on the App Store"
                    className="h-8 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://www.gaialuxury.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Get it on Google Play"
                  className="inline-block transition-opacity hover:opacity-80"
                >
                  <img
                    src="/assets/gaia/badge-google-play.png"
                    alt="Get it on Google Play"
                    className="h-8 w-auto object-contain"
                  />
                </a>
              </div>
            </FooterAccordion>
          </div>

          {/* Mobile App Store & Google Play Store Badges always accessible below accordions */}
          <div className="mt-7 flex items-center justify-center gap-2.5 md:hidden">
            <a
              href="https://www.gaialuxury.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Download on the App Store"
              className="inline-block transition-opacity hover:opacity-80"
            >
              <img
                src="/assets/gaia/badge-app-store.png"
                alt="Download on the App Store"
                className="h-8 w-auto object-contain"
              />
            </a>
            <a
              href="https://www.gaialuxury.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Get it on Google Play"
              className="inline-block transition-opacity hover:opacity-80"
            >
              <img
                src="/assets/gaia/badge-google-play.png"
                alt="Get it on Google Play"
                className="h-8 w-auto object-contain"
              />
            </a>
          </div>

          {/* LV Ship-to / Legal Row */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#e8e5df] pt-6 text-[11.5px] text-[#5e574b] md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5">
                Ship to :{' '}
                <strong className="font-medium text-[#1c1914]">Kingdom of Bahrain</strong>
              </span>
              <select
                aria-label="Select currency"
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                className="border-b border-[#d6d1c7] bg-transparent pb-0.5 text-[16px] text-[#1c1914] focus:outline-none sm:text-[11.5px]"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onLanguageToggle}
                className="flex items-center gap-1 hover:text-[#1c1914]"
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />
                {language === 'en' ? 'العربية' : 'English'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onOpenInfo('terms')}
                className="hover:text-[#1c1914]"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('privacy')}
                className="hover:text-[#1c1914]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                className="hover:text-[#1c1914]"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Centered Maison Signature */}
          <div className="mt-10 flex justify-center">
            <img
              src="/assets/gaia/gaia-logo.png"
              alt="GAIA Luxury"
              className="h-11 w-auto object-contain"
            />
          </div>
          {/* Accepted Payment Methods */}
          <Reveal className="mt-8 flex justify-center border-t border-[#ece8e1] pt-6">
            <PaymentLogos />
          </Reveal>
        </div>

        {/* Original Black Bottom Copyright & Powered By FABRIC Bar */}
        <div className="gaia-bottom-bar-safe w-full bg-[#141414] text-white">
          <div className="relative mx-auto flex max-w-[1366px] flex-col items-center justify-center gap-3 px-5 py-4 md:px-10 lg:px-16">
            <p className="text-center text-[11.5px] font-semibold tracking-[0.01em] text-white">
              © 2026 Gaia Luxury. All Rights Reserved.
            </p>
            <div className="flex items-center gap-2.5 lg:absolute lg:right-16">
              <span className="text-[11.5px] font-semibold text-white">Powered By</span>
              <img
                src="/assets/gaia/fabric-logo.png"
                alt="FABRIC"
                className="h-8 w-8 object-contain md:h-9 md:w-9"
              />
            </div>
          </div>
        </div>
      </footer>

      {/* Left Slide-Out Maison Menu Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/45 animate-gaia-fade"
          role="dialog"
          aria-modal="true"
          aria-label="Maison Menu"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-[320px] flex-col overflow-y-auto bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl animate-gaia-drawer-left sm:max-w-sm sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ece8e1] pb-5">
              <img src="/assets/gaia/gaia-logo.png" alt="GAIA Luxury" className="h-9 w-auto" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center text-[#1c1914] hover:bg-[#f4f2ee]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-7 flex flex-col space-y-5 text-[15px] font-normal text-[#1c1914]">
              {(
                [
                  ['Shoes & Bags', 'Bags'],
                  ['Notebooks', 'Notebooks'],
                  ['Travel Luggage', 'Travel Luggage'],
                  ['Perfumes & Scarves', 'Perfumes & Scarves'],
                  ['Headbands', 'Headbands'],
                ] as [string, ProductCategory][]
              ).map(([label, cat]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    openFirstInCategory(cat);
                    setMenuOpen(false);
                  }}
                  className="flex items-center justify-between text-left transition-colors hover:text-[#8c6a2e]"
                >
                  <span>{label}</span>
                  <ChevronRight className="h-4 w-4 text-[#8c6a2e]" strokeWidth={1.35} />
                </button>
              ))}
              <div className="h-px bg-[#ece8e1]" />
              <button
                type="button"
                onClick={() => {
                  onOpenInfo('about');
                  setMenuOpen(false);
                }}
                className="text-left text-[13.5px] text-[#5e574b] hover:text-[#1c1914]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenInfo('location');
                  setMenuOpen(false);
                }}
                className="text-left text-[13.5px] text-[#5e574b] hover:text-[#1c1914]"
              >
                Location — Bahrain
              </button>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex h-11 items-center justify-center gap-2 rounded-full border border-[#1c1914] text-xs font-medium text-[#1c1914] hover:bg-[#1c1914] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Concierge
              </a>
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}
