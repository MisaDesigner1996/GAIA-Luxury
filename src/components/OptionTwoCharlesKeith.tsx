import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Award,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Facebook,
  Globe,
  Heart,
  Instagram,
  MessageCircle,
  RefreshCw,
  Search,
  ShoppingBag,
  Truck,
  User,
  X,
  Youtube,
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
import { PaymentLogos } from './PaymentLogos';
import { Reveal } from './Reveal';
import { FooterAccordion } from './FooterAccordion';
import { lockBodyScroll } from '../utils/scrollLock';

interface OptionTwoProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  language: 'en' | 'ar';
  onLanguageToggle: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenInfo: (type: InfoModalType) => void;
  onSelectProduct: (product: Product) => void;
}

export function OptionTwoCharlesKeith({
  currency,
  onCurrencyChange,
  language,
  onLanguageToggle,
  bagCount,
  onOpenBag,
  onOpenInfo,
  onSelectProduct,
}: OptionTwoProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [inspirationIndex, setInspirationIndex] = useState(0);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const byId = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);

  useEffect(() => {
    if (!menuOpen) return;
    return lockBodyScroll();
  }, [menuOpen]);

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

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openFirstInCategory = (category: ProductCategory) => {
    if (category === 'All') {
      onSelectProduct(PRODUCTS[0]);
      return;
    }
    const found = PRODUCTS.find((p) => p.category === category);
    if (found) onSelectProduct(found);
  };

  const categoryStrip: { label: string; image: string; blend?: boolean; productId: string }[] = [
    {
      label: 'MINI POCKETINO',
      image: '/assets/gaia/hd/best-mini-pocketino.jpg',
      blend: true,
      productId: 'mini-pocketino-avocado',
    },
    {
      label: 'PYRAMID BAGS',
      image: '/assets/gaia/hd/best-pyramid-gold.jpg',
      blend: true,
      productId: 'pyramid-micro-gold',
    },
    {
      label: 'NOTEBOOKS',
      image: '/assets/gaia/hd/notebook-burgundy.jpg',
      blend: true,
      productId: 'notebook-croco-burgundy',
    },
    {
      label: 'HEADBANDS',
      image: '/assets/gaia/hd/headband-matte-champagne.jpg',
      productId: 'headband-matte-champagne',
    },
  ];

  const spotlightTiles: { label: string; image: string; blend?: boolean; productId: string }[] = [
    {
      label: 'CARRY-ON SUITCASES',
      image: '/assets/gaia/hd/luggage-gold.jpg',
      productId: 'luggage-gold',
    },
    {
      label: 'CRYSTAL HEADBANDS',
      image: '/assets/gaia/hd/headband-shiny-jade.jpg',
      productId: 'headband-shiny-jade',
    },
    {
      label: 'EXOTIC PYTHON',
      image: '/assets/gaia/hd/best-pyramid-python.jpg',
      blend: true,
      productId: 'pyramid-micro-python',
    },
    {
      label: 'BAGS SCARVES',
      image: '/assets/gaia/hd/bagscarf-feathers.jpg',
      productId: 'bagscarf-feathers',
    },
  ];

  const inspirationItems: { image: string; productId: string; alt: string }[] = [
    {
      image: '/assets/gaia/hd/headband-matte-blue.jpg',
      productId: 'headband-matte-blue',
      alt: 'GAIA Matte Crystal Blue Headband',
    },
    {
      image: '/assets/gaia/hd/headband-matte-burgundy.jpg',
      productId: 'headband-matte-burgundy',
      alt: 'GAIA Matte Crystal Burgundy Headband',
    },
    {
      image: '/assets/gaia/hd/scarf-chain.jpg',
      productId: 'scarf-chain',
      alt: 'GAIA Chain Silk Scarf',
    },
    {
      image: '/assets/gaia/hd/luggage-black.jpg',
      productId: 'luggage-black',
      alt: 'GAIA Metallic Black Carry-On Suitcase',
    },
    {
      image: '/assets/gaia/hd/scarf-deco.jpg',
      productId: 'scarf-deco',
      alt: 'GAIA Deco Silk Scarf',
    },
    {
      image: '/assets/gaia/hd/luggage-pink.jpg',
      productId: 'luggage-pink',
      alt: 'GAIA Metallic Pink Carry-On Suitcase',
    },
    {
      image: '/assets/gaia/hd/bagscarf-velvet.jpg',
      productId: 'bagscarf-velvet',
      alt: 'GAIA Velvet Bag Scarf',
    },
    {
      image: '/assets/gaia/hd/headband-matte-gold.jpg',
      productId: 'headband-matte-gold',
      alt: 'GAIA Matte Crystal Gold Headband',
    },
  ];

  const visibleInspiration = [0, 1, 2, 3].map(
    (offset) => inspirationItems[(inspirationIndex + offset) % inspirationItems.length]
  );

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div
      id="top-opt2"
      style={{ fontFamily: 'var(--font-ck)' }}
      className="min-h-screen bg-white text-[#1c1914]"
    >
      {/* 1. Slim Dismissible Top Bar (Exact C&K Top Strip) */}
      {bannerVisible && (
        <div className="relative flex items-center justify-center border-b border-[#ece8e1] bg-white px-10 py-2 text-center text-[11px] text-[#1c1914] sm:py-1.5">
          <p className="leading-snug">
            <span className="font-semibold">Bahrain &amp; GCC</span> Complimentary Concierge
            Styling on All Orders
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-[#5e574b] hover:text-[#1c1914] sm:right-2.5 sm:h-8 sm:w-8"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      )}

      {/* 2. Ultra-Clean Single-Row Centered-Logo Header (Exact C&K Architecture) */}
      <header className="sticky top-0 z-40 border-b border-[#e8e5df] bg-white">
        <div className="mx-auto grid h-[58px] max-w-[1440px] grid-cols-3 items-center px-3 sm:px-4 md:px-7">
          {/* Left Zone */}
          <div className="flex items-center gap-2 text-[11.5px] font-medium tracking-[0.06em] sm:gap-4 md:gap-6">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Toggle search"
              className="flex h-10 w-9 items-center justify-center text-[#1c1914] transition-colors hover:text-[#8c6a2e] sm:h-auto sm:w-auto"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 items-center whitespace-nowrap uppercase text-[#1c1914] transition-colors hover:text-[#8c6a2e] sm:h-auto"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => openFirstInCategory('Bags')}
              className="hidden whitespace-nowrap text-[12px] font-normal italic tracking-[0.08em] text-[#1c1914] transition-colors hover:text-[#8c6a2e] sm:inline-block"
            >
              SIGNATURE
            </button>
            <button
              type="button"
              onClick={() => openFirstInCategory('Perfumes & Scarves')}
              className="hidden whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.04em] text-[#8c6a2e] transition-opacity hover:opacity-75 md:inline-block"
            >
              New In
            </button>
          </div>

          {/* Center Zone: Original GAIA Luxury Logo */}
          <div className="flex justify-center">
            <a href="#top-opt2" aria-label="GAIA Luxury Home" className="flex items-center">
              <img
                src="/assets/gaia/gaia-logo.png"
                alt="GAIA Luxury"
                className="h-10 w-auto object-contain md:h-11"
              />
            </a>
          </div>

          {/* Right Zone: Icon Cluster + Language/Currency */}
          <div className="flex items-center justify-end gap-3.5 md:gap-4">
            <button
              type="button"
              onClick={() => onOpenInfo('shipping')}
              aria-label="Delivery info"
              className="hidden text-[#1c1914] transition-colors hover:text-[#8c6a2e] lg:inline-flex"
            >
              <Bell className="h-[17px] w-[17px]" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => {
                if (wishlistIds.length > 0) {
                  const first = byId.get(wishlistIds[0]);
                  if (first) onSelectProduct(first);
                } else {
                  onOpenInfo('about');
                }
              }}
              aria-label={`Saved pieces (${wishlistIds.length})`}
              className="relative hidden text-[#1c1914] transition-colors hover:text-[#8c6a2e] sm:inline-flex"
            >
              <Heart className="h-[17px] w-[17px]" strokeWidth={1.5} />
              {wishlistIds.length > 0 && (
                <span className="ml-0.5 text-[10px] font-semibold tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag (${bagCount})`}
              className="relative flex h-10 min-w-[40px] items-center justify-end text-[#1c1914] transition-colors hover:text-[#8c6a2e] sm:h-auto sm:min-w-0"
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="ml-1 text-[10.5px] font-semibold tabular-nums">{bagCount}</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('account')}
              aria-label="My account"
              className="hidden text-[#1c1914] transition-colors hover:text-[#8c6a2e] sm:inline-flex"
            >
              <User className="h-[17px] w-[17px]" strokeWidth={1.5} />
            </button>

            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setCurrencyMenuOpen((v) => !v)}
                className="flex items-center gap-1 border-l border-[#e6e2da] pl-3 text-[11px] font-medium text-[#1c1914]"
              >
                <Globe className="h-3.5 w-3.5 text-[#5e574b]" strokeWidth={1.5} />
                <span>{language === 'en' ? `EN · ${currency}` : `AR · ${currency}`}</span>
                <ChevronDown className="h-3 w-3" strokeWidth={1.5} />
              </button>
              {currencyMenuOpen && (
                <div className="absolute right-0 top-[calc(100%+10px)] z-50 w-32 border border-[#e6e2da] bg-white py-1 shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      onLanguageToggle();
                      setCurrencyMenuOpen(false);
                    }}
                    className="block w-full border-b border-[#f0ece4] px-3 py-1.5 text-left text-[11px] font-medium text-[#8c6a2e] hover:bg-[#f7f6f3]"
                  >
                    Switch to {language === 'en' ? 'العربية' : 'English'}
                  </button>
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        onCurrencyChange(c.code);
                        setCurrencyMenuOpen(false);
                      }}
                      className={`block w-full px-3 py-1.5 text-left text-[11px] hover:bg-[#f7f6f3] ${
                        c.code === currency ? 'font-semibold text-[#1c1914]' : 'text-[#5e574b]'
                      }`}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Search Panel */}
        {searchOpen && (
          <div className="max-h-[calc(100dvh-58px)] overflow-y-auto overscroll-contain border-t border-[#e8e5df] bg-white px-4 py-4 shadow-sm animate-gaia-panel md:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center border-b border-[#1c1914] pb-2">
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
                  className="p-1.5 text-[#5e574b] hover:text-[#1c1914]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {searchMatches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectProduct(p);
                      setSearchOpen(false);
                    }}
                    className="group text-left"
                  >
                    <div className="flex aspect-square items-center justify-center bg-[#f7f6f3] p-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className={`max-h-full max-w-full object-contain transition-transform group-hover:scale-105 ${
                          p.blendMultiply ? 'mix-blend-multiply' : ''
                        }`}
                      />
                    </div>
                    <p className="mt-2 truncate text-xs font-medium text-[#1c1914]">{p.name}</p>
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
        {/* 3. SLIM FULL-WIDTH PROMO BANNER (Exact C&K Frosty Strip Tinted to GAIA Gold/Champagne) */}
        <section className="relative w-full border-b border-[#ece4d4] bg-gradient-to-r from-[#f7f2e8] via-[#efe5d2] to-[#f7f2e8]">
          <div className="mx-auto flex max-w-[1366px] flex-col items-center justify-center gap-3 px-6 py-5 text-center md:flex-row md:gap-12 md:py-6">
            <div className="flex flex-col items-center leading-none">
              <span className="text-[34px] font-normal tracking-[0.04em] text-[#1c1914] md:text-[42px]">
                NEW
              </span>
              <span className="mt-1 text-[11px] font-normal tracking-[0.02em] text-[#5e574b]">
                Bahrain Atelier
              </span>
            </div>

            <div className="text-center">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-[#1c1914] uppercase md:text-[16px]">
                Signature Additions
              </p>
              <p className="mt-0.5 text-[16px] font-semibold tracking-normal text-[#1c1914] md:text-[20px]">
                Pocketino, Pyramid Bag &amp; New Bags Scarves
              </p>
            </div>

            <button
              type="button"
              onClick={() => openFirstInCategory('Bags')}
              className="whitespace-nowrap text-[12px] font-normal text-[#1c1914] underline underline-offset-4 transition-colors hover:text-[#8c6a2e]"
            >
              Shop Now
            </button>
          </div>
          <span className="pointer-events-none absolute bottom-1.5 right-4 hidden text-[9.5px] text-[#5e574b] md:block">
            *Prices in {currency}
          </span>
        </section>

        {/* 4. FULL-BLEED TWO-IMAGE SPLIT HERO BANNER (Two Separate Provided Images) */}
        <section className="relative grid h-[440px] w-full grid-cols-1 grid-rows-2 overflow-hidden bg-[#0a1d24] sm:h-[380px] sm:grid-cols-2 sm:grid-rows-1 md:h-[440px] lg:h-[480px]">
          <div className="group relative h-full w-full overflow-hidden bg-[#071920]">
            <img
              src="/assets/aistudio/image_3b163f3d.png"
              alt="GAIA Luxury teal pebbled leather top-handle handbags"
              referrerPolicy="no-referrer"
              className="animate-gaia-hero-img h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="group relative h-full w-full overflow-hidden bg-[#1e2d35]">
            <img
              src="/assets/aistudio/image_3f19e41e.png"
              alt="GAIA Luxury Pocketino leather handbags on sunlit beach"
              referrerPolicy="no-referrer"
              style={{ animationDelay: '110ms' }}
              className="animate-gaia-hero-img h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {/* Measured scrim on right panel keeping title & underlined link crisp */}
            <div className="pointer-events-none absolute inset-0 bg-black/28" />
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center text-white sm:px-6">
              <h1 className="text-[26px] font-semibold leading-tight tracking-normal animate-gaia-rise sm:text-[32px] lg:text-[38px]">
                Pocketino
              </h1>
              <button
                type="button"
                onClick={() => openFirstInCategory('Bags')}
                style={{ animationDelay: '140ms' }}
                className="gaia-link-underline mt-2.5 text-[11.5px] font-medium tracking-[0.04em] text-white underline underline-offset-4 animate-gaia-rise sm:mt-3 sm:text-[13px]"
              >
                SHOP NOW
              </button>
            </div>
          </div>
        </section>

        {/* 5. FOUR-COLUMN SHARP CATEGORY STRIP (Smooth peeking horizontal swipe on mobile) */}
        <section className="w-full border-b border-[#ece8e1] bg-white">
          <div className="no-scrollbar gaia-snap-pad flex snap-x snap-mandatory divide-x divide-[#f0ece4] overflow-x-auto md:grid md:grid-cols-4 md:overflow-visible">
            {categoryStrip.map((tile) => {
              const product = byId.get(tile.productId);
              return (
                <button
                  key={tile.label}
                  type="button"
                  onClick={() => product && onSelectProduct(product)}
                  className="group flex w-[46%] shrink-0 snap-start flex-col items-center px-3.5 pb-5 pt-6 text-center transition-colors hover:bg-[#faf9f6] focus:outline-none sm:w-[32%] md:w-auto md:px-4 md:pb-6 md:pt-8"
                >
                  <div className="flex aspect-square w-full max-w-[240px] items-center justify-center overflow-hidden">
                    <img
                      src={tile.image}
                      alt={tile.label}
                      referrerPolicy="no-referrer"
                      className={`max-h-[90%] max-w-[90%] object-contain transition-transform duration-300 group-hover:scale-105 ${
                        tile.blend ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </div>
                  <span className="mt-4 text-[10.5px] font-normal tracking-[0.04em] text-[#1c1914] uppercase md:mt-5 md:text-[11px]">
                    {tile.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 6. LARGE 50/50 EDITORIAL PAIR 1 (Exact C&K Top-Left Headline Overlay) */}
        <section className="grid w-full grid-cols-1 md:grid-cols-2">
          <div className="group relative aspect-[4/4.3] w-full overflow-hidden bg-[#d8d3ca]">
            <img
              src="/assets/gaia/hd/editorial-pyramid-bag.jpg"
              alt="GAIA Pyramid Bags in Focus"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
            <div className="absolute left-6 top-6 text-white md:left-8 md:top-8">
              <h2 className="text-[28px] font-semibold tracking-[-0.005em] lg:text-[32px]">
                Pyramid Bag
              </h2>
              <button
                type="button"
                onClick={() => openFirstInCategory('Bags')}
                className="mt-1.5 text-[12px] font-medium tracking-[0.06em] text-white underline underline-offset-4 hover:opacity-80"
              >
                SHOP HERE
              </button>
            </div>
          </div>

          <div className="group relative aspect-[4/4.3] w-full overflow-hidden bg-[#ebe7e0]">
            <img
              src="/assets/gaia/hd/editorial-comfy-loafers.jpg"
              alt="Comfy Loafers"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />
            <div className="absolute left-6 top-6 text-white md:left-8 md:top-8">
              <h2 className="text-[28px] font-semibold tracking-[-0.005em] lg:text-[32px]">
                Comfy Loafers
              </h2>
              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                className="mt-1.5 text-[12px] font-medium tracking-[0.06em] text-white underline underline-offset-4 hover:opacity-80"
              >
                SHOP HERE
              </button>
            </div>
          </div>
        </section>

        {/* 7. LARGE 50/50 EDITORIAL PAIR 2 */}
        <section className="grid w-full grid-cols-1 md:grid-cols-2">
          <div className="group relative aspect-[4/4.3] w-full overflow-hidden bg-[#2b2117]">
            <img
              src="/assets/gaia/hd/editorial-oro-parfum.jpg"
              alt="Oro Eau de Parfum"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />
            <div className="absolute left-6 top-6 text-white md:left-8 md:top-8">
              <h2 className="text-[28px] font-semibold tracking-[-0.005em] lg:text-[32px]">
                Oro Eau de Parfum
              </h2>
              <button
                type="button"
                onClick={() => openFirstInCategory('Perfumes & Scarves')}
                className="mt-1.5 text-[12px] font-medium tracking-[0.06em] text-white underline underline-offset-4 hover:opacity-80"
              >
                SHOP HERE
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const scarf = byId.get('scarf-arabesque');
              if (scarf) onSelectProduct(scarf);
            }}
            className="group relative aspect-[4/4.3] w-full overflow-hidden bg-[#f4efe7] focus:outline-none"
            aria-label="Preview Arabesque Scarf"
          >
            <img
              src="/assets/gaia/hd/scarf-arabesque.jpg"
              alt="GAIA Arabesque Silk Scarf"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>
        </section>

        {/* 8. "BEST SELLERS" 4-COLUMN GRID (Horizontal swipe scroller on mobile) */}
        <section className="w-full pt-10 md:pt-14">
          <div className="px-4 pb-4 md:px-7">
            <h2 className="text-[19px] font-semibold tracking-normal text-[#1c1914] md:text-[22px]">
              Best Sellers
            </h2>
          </div>

          <div className="no-scrollbar gaia-snap-pad flex snap-x snap-mandatory gap-2 overflow-x-auto bg-white px-4 md:grid md:grid-cols-4 md:gap-[3px] md:overflow-visible md:px-0">
            {spotlightTiles.map((tile) => {
              const product = byId.get(tile.productId);
              return (
                <button
                  key={tile.label}
                  type="button"
                  onClick={() => product && onSelectProduct(product)}
                  className="group flex w-[68%] shrink-0 snap-start flex-col bg-white text-center focus:outline-none sm:w-[46%] md:w-auto"
                >
                  <div className="relative aspect-[3/3.6] w-full overflow-hidden bg-[#f7f6f3]">
                    <img
                      src={tile.image}
                      alt={tile.label}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        tile.blend
                          ? 'object-contain p-5 mix-blend-multiply md:p-6'
                          : 'object-cover object-center'
                      }`}
                    />
                  </div>
                  <span className="py-3 text-[10.5px] font-normal tracking-[0.04em] text-[#1c1914] uppercase md:py-3.5 md:text-[11px]">
                    {tile.label}
                  </span>
                </button>
              );
            })}
            <div className="w-2 shrink-0 md:hidden" aria-hidden="true" />
          </div>
        </section>

        {/* 9. "Headband Styles" CAROUSEL (Native touch swipe on mobile, arrow carousel on desktop) */}
        <section className="w-full px-4 py-10 md:px-10 md:py-16">
          <h2 className="mb-6 text-center text-[19px] font-semibold tracking-normal text-[#1c1914] md:mb-7 md:text-[22px]">
            Headband Styles
          </h2>

          {/* Mobile: Smooth Horizontal Swipe through all 8 styles */}
          <div className="no-scrollbar gaia-snap-pad -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:hidden">
            {inspirationItems.map((item) => {
              const product = byId.get(item.productId);
              const isSaved = wishlistIds.includes(item.productId);
              return (
                <div
                  key={item.productId}
                  className="group relative aspect-[3/3.9] w-[66%] shrink-0 snap-start overflow-hidden bg-[#f4efe7]"
                >
                  <button
                    type="button"
                    onClick={() => product && onSelectProduct(product)}
                    aria-label={`View ${item.alt}`}
                    className="h-full w-full focus:outline-none"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.productId)}
                    aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
                    className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center bg-white/95 text-[#1c1914] shadow-sm"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        isSaved ? 'fill-[#cb9f56] text-[#cb9f56]' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              );
            })}
            <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
          </div>

          {/* Desktop: 4-Card Arrow Carousel */}
          <div className="relative mx-auto hidden max-w-[1366px] md:block">
            <button
              type="button"
              onClick={() =>
                setInspirationIndex(
                  (idx) => (idx - 1 + inspirationItems.length) % inspirationItems.length
                )
              }
              aria-label="Previous inspiration"
              className="absolute -left-5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-transparent text-[#1c1914] transition-colors hover:text-[#8c6a2e]"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={1.5} />
            </button>

            <div
              key={inspirationIndex}
              className="grid grid-cols-4 gap-4 animate-gaia-carousel"
            >
              {visibleInspiration.map((item, idx) => {
                const product = byId.get(item.productId);
                const isSaved = wishlistIds.includes(item.productId);
                return (
                  <div
                    key={`${item.productId}-${idx}`}
                    className="group relative aspect-[3/3.9] overflow-hidden bg-[#f4efe7]"
                  >
                    <button
                      type="button"
                      onClick={() => product && onSelectProduct(product)}
                      aria-label={`View ${item.alt}`}
                      className="h-full w-full focus:outline-none"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.productId)}
                      aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
                      className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center bg-white/90 text-[#1c1914] transition-colors hover:bg-[#f4ece0]"
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          isSaved ? 'fill-[#cb9f56] text-[#cb9f56]' : ''
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setInspirationIndex((idx) => (idx + 1) % inspirationItems.length)}
              aria-label="Next inspiration"
              className="absolute -right-5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-transparent text-[#1c1914] transition-colors hover:text-[#8c6a2e]"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="text-[11.5px] font-medium text-[#1c1914] underline underline-offset-4 transition-colors hover:text-[#8c6a2e]"
            >
              View More
            </button>
          </div>
        </section>

        {/* 10. THREE-COLUMN SERVICE ASSURANCE STRIP (Exact C&K Icon Band) */}
        <section className="mx-auto max-w-[1366px] px-4 md:px-7">
          <div className="grid grid-cols-1 divide-y divide-[#e6e2da] border border-[#ece8e1] bg-[#faf9f6] md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="flex items-center justify-start gap-3.5 px-6 py-5 sm:justify-center sm:py-6">
              <Truck className="h-6 w-6 shrink-0 text-[#8c6a2e]" strokeWidth={1.35} />
              <div className="text-left">
                <p className="text-[12px] font-semibold text-[#1c1914]">
                  Regional &amp; Global Delivery
                </p>
                <p className="text-[11px] text-[#5e574b]">Dispatched from Kingdom of Bahrain</p>
              </div>
            </div>
            <div className="flex items-center justify-start gap-3.5 px-6 py-5 sm:justify-center sm:py-6">
              <RefreshCw className="h-6 w-6 shrink-0 text-[#8c6a2e]" strokeWidth={1.35} />
              <div className="text-left">
                <p className="text-[12px] font-semibold text-[#1c1914]">Personal Client Care</p>
                <p className="text-[11px] text-[#5e574b]">Direct WhatsApp &amp; email assistance</p>
              </div>
            </div>
            <div className="flex items-center justify-start gap-3.5 px-6 py-5 sm:justify-center sm:py-6">
              <Award className="h-6 w-6 shrink-0 text-[#8c6a2e]" strokeWidth={1.35} />
              <div className="text-left">
                <p className="text-[12px] font-semibold text-[#1c1914]">Signature Craftsmanship</p>
                <p className="text-[11px] text-[#5e574b]">Authentic genuine leather &amp; design</p>
              </div>
            </div>
          </div>
        </section>

        {/* 11. SLIM CATEGORY QUICK-LINK STRIP (Clean single-line horizontal scroller on mobile) */}
        <div className="mt-8 border-y border-[#ece8e1] bg-white py-3.5">
          <div className="no-scrollbar mx-auto flex max-w-[1366px] items-center justify-start gap-x-5 overflow-x-auto px-4 text-[10.5px] font-medium tracking-[0.06em] whitespace-nowrap text-[#5e574b] uppercase md:justify-center md:gap-x-6">
            {(
              [
                ['NEW IN', 'All'],
                ['BAGS', 'Bags'],
                ['NOTEBOOKS', 'Notebooks'],
                ['LUGGAGE', 'Travel Luggage'],
                ['PERFUMES', 'Perfumes & Scarves'],
                ['SCARVES', 'Perfumes & Scarves'],
                ['HEADBANDS', 'Headbands'],
              ] as [string, ProductCategory][]
            ).map(([label, cat], idx, arr) => (
              <span key={label} className="flex shrink-0 items-center gap-5 md:gap-6">
                <button
                  type="button"
                  onClick={() => openFirstInCategory(cat)}
                  className="transition-colors hover:text-[#1c1914]"
                >
                  {label}
                </button>
                {idx < arr.length - 1 && <span className="h-3 w-px bg-[#dcd7cd]" />}
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* 12. EXACT C&K MULTI-COLUMN FOOTER (+ / - Accordions on Mobile) */}
      <footer className="bg-white pt-6 text-[#1c1914] md:pt-10">
        <div className="mx-auto max-w-[1366px] px-5 pb-10 sm:px-6 md:px-10">
          <Reveal className="flex flex-col md:grid md:grid-cols-4 md:gap-8 lg:grid-cols-12">
            <FooterAccordion
              title="Get In Touch"
              className="border-t border-[#ece8e1] md:border-t-0 lg:col-span-2"
              headingClassName="text-[11px] font-bold tracking-[0.04em] uppercase"
              bodyClassName="mt-0 md:mt-3"
              borderClassName="border-b border-[#ece8e1]"
              iconClassName="text-[#1c1914]"
            >
              <ul className="space-y-1 text-[13px] text-[#5e574b] md:space-y-2 md:text-[11px]">
                <li>
                  <button type="button" onClick={() => onOpenInfo('contact')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Contact Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('shipping')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Shipping &amp; Delivery
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenBag} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Shopping Bag
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('account')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    My Account
                  </button>
                </li>
                <li>
                  <a href={CONTACT_INFO.phoneHref} className="flex min-h-[38px] items-center tabular-nums hover:text-[#1c1914] md:inline-block md:min-h-0">
                    {CONTACT_INFO.phone}
                  </a>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="About Us"
              className="lg:col-span-2"
              headingClassName="text-[11px] font-bold tracking-[0.04em] uppercase"
              bodyClassName="mt-0 md:mt-3"
              borderClassName="border-b border-[#ece8e1]"
              iconClassName="text-[#1c1914]"
            >
              <ul className="space-y-1 text-[13px] text-[#5e574b] md:space-y-2 md:text-[11px]">
                <li>
                  <button type="button" onClick={() => onOpenInfo('about')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Brand Story
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('location')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Bahrain Location
                  </button>
                </li>
                <li>
                  <a href={CONTACT_INFO.emailHref} className="flex min-h-[38px] items-center break-all hover:text-[#1c1914] md:inline-block md:min-h-0 md:break-normal">
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Categories"
              className="lg:col-span-2"
              headingClassName="text-[11px] font-bold tracking-[0.04em] uppercase"
              bodyClassName="mt-0 md:mt-3"
              borderClassName="border-b border-[#ece8e1]"
              iconClassName="text-[#1c1914]"
            >
              <ul className="space-y-1 text-[13px] text-[#5e574b] md:space-y-2 md:text-[11px]">
                <li>
                  <button type="button" onClick={() => openFirstInCategory('Bags')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Shoes &amp; Bags
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openFirstInCategory('Notebooks')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Notebooks
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openFirstInCategory('Travel Luggage')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Travel Luggage
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openFirstInCategory('Perfumes & Scarves')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Perfumes &amp; Scarves
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openFirstInCategory('Headbands')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Headbands
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Legal"
              className="lg:col-span-2"
              headingClassName="text-[11px] font-bold tracking-[0.04em] uppercase"
              bodyClassName="mt-0 md:mt-3"
              borderClassName="border-b border-[#ece8e1]"
              iconClassName="text-[#1c1914]"
            >
              <ul className="space-y-1 text-[13px] text-[#5e574b] md:space-y-2 md:text-[11px]">
                <li>
                  <button type="button" onClick={() => onOpenInfo('terms')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('privacy')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1c1914] md:inline-block md:min-h-0 md:w-auto">
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            {/* Right Newsletter Block (Exact C&K Sharp Bordered Input + Solid Dark Button) */}
            <div className="mt-7 md:col-span-4 md:mt-0 lg:col-span-4">
              <h3 className="text-[11px] font-bold tracking-[0.04em] uppercase">
                Be the First to Know
              </h3>
              <p className="mt-1.5 text-[11px] text-[#5e574b]">
                Receive updates on new Pocketino drops, limited scarves &amp; Bahrain previews.
              </p>

              {newsletterSubscribed ? (
                <p className="mt-3 border border-[#e5d8be] bg-[#f4ece0] px-3 py-2.5 text-[11px] font-medium text-[#1c1914]">
                  Thank you for subscribing to GAIA Luxury.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="h-10 min-w-0 flex-1 border border-[#d6d1c7] px-3 text-[16px] text-[#1c1914] placeholder:text-[#857d70] focus:border-[#1c1914] focus:outline-none md:h-9 md:text-[11px]"
                  />
                  <button
                    type="submit"
                    className="h-10 shrink-0 bg-[#1c1914] px-4 text-[10.5px] font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#383126] sm:px-5 md:h-9"
                  >
                    Subscribe
                  </button>
                </form>
              )}

              <p className="mt-2 text-[10px] text-[#5e574b]">
                By subscribing, you agree to GAIA Luxury&apos;s{' '}
                <button
                  type="button"
                  onClick={() => onOpenInfo('terms')}
                  className="underline hover:text-[#1c1914]"
                >
                  Terms &amp; Conditions
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="underline hover:text-[#1c1914]"
                >
                  Privacy Policy
                </button>
                .
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.gaialuxury.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download on the App Store"
                  className="inline-block transition-opacity hover:opacity-85"
                >
                  <img
                    src="/assets/gaia/badge-app-store.png"
                    alt="Download on the App Store"
                    className="h-9 w-auto object-contain"
                  />
                </a>
                <a
                  href="https://www.gaialuxury.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Get it on Google Play"
                  className="inline-block transition-opacity hover:opacity-85"
                >
                  <img
                    src="/assets/gaia/badge-google-play.png"
                    alt="Get it on Google Play"
                    className="h-9 w-auto object-contain"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Footer Bottom Meta Row */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#ece8e1] pt-5 text-center md:flex-row md:items-center md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#5e574b] md:justify-start">
              <span>
                <strong className="font-semibold text-[#1c1914]">LOCATION:</strong>{' '}
                <button
                  type="button"
                  onClick={() => onOpenInfo('location')}
                  className="underline underline-offset-2 hover:text-[#1c1914]"
                >
                  Bahrain ({language.toUpperCase()}), {currency}
                </button>
              </span>
              <span className="text-[#d6d1c7]">|</span>
              <button
                type="button"
                onClick={onLanguageToggle}
                className="flex items-center gap-1 hover:text-[#1c1914]"
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />
                {language === 'en' ? 'English' : 'العربية'}
              </button>
            </div>

            <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-end">
              <div className="flex items-center gap-3.5 text-[#1c1914]">
                <span className="text-[10px] font-bold tracking-[0.06em] uppercase">Follow Us</span>
                <a
                  href="https://www.gaialuxury.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center hover:text-[#8c6a2e] md:h-auto md:w-auto"
                >
                  <Facebook className="h-3.5 w-3.5" strokeWidth={1.7} />
                </a>
                <a
                  href="https://www.gaialuxury.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center hover:text-[#8c6a2e] md:h-auto md:w-auto"
                >
                  <Instagram className="h-3.5 w-3.5" strokeWidth={1.7} />
                </a>
                <a
                  href="https://www.gaialuxury.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="flex h-8 w-8 items-center justify-center hover:text-[#8c6a2e] md:h-auto md:w-auto"
                >
                  <Youtube className="h-3.5 w-3.5" strokeWidth={1.7} />
                </a>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-8 w-8 items-center justify-center hover:text-[#8c6a2e] md:h-auto md:w-auto"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.7} />
                </a>
              </div>
              <a
                href="#top-opt2"
                aria-label="Back to top"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#e6e2da] text-[#1c1914] hover:bg-[#f7f6f3] md:h-8 md:w-8"
              >
                <ChevronUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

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

      {/* Slide-Out Left Menu Drawer (Functional MENU button) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/40 animate-gaia-fade"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-[300px] flex-col overflow-y-auto bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl animate-gaia-drawer-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ece8e1] pb-4">
              <img src="/assets/gaia/gaia-logo.png" alt="GAIA Luxury" className="h-8 w-auto" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center hover:bg-[#f7f6f3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col divide-y divide-[#f0ece4] text-sm">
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
                  className="flex items-center justify-between py-3.5 text-left font-medium text-[#1c1914] hover:text-[#8c6a2e]"
                >
                  <span>{label}</span>
                  <ChevronRight className="h-4 w-4 text-[#8c6a2e]" strokeWidth={1.4} />
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  onOpenInfo('about');
                  setMenuOpen(false);
                }}
                className="py-3.5 text-left text-[#5e574b] hover:text-[#1c1914]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenInfo('contact');
                  setMenuOpen(false);
                }}
                className="py-3.5 text-left text-[#5e574b] hover:text-[#1c1914]"
              >
                Contact Us
              </button>
            </nav>

            <div className="mt-auto space-y-3 border-t border-[#ece8e1] pt-5 text-xs text-[#1c1914]">
              <button
                type="button"
                onClick={() => {
                  onLanguageToggle();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 font-medium text-[#8c6a2e]"
              >
                <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{language === 'en' ? 'Switch to العربية' : 'Switch to English'}</span>
              </button>
              <div>
                <label
                  htmlFor="opt2-mobile-currency"
                  className="block text-[10.5px] font-semibold tracking-[0.06em] text-[#5e574b] uppercase"
                >
                  Currency
                </label>
                <select
                  id="opt2-mobile-currency"
                  value={currency}
                  onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                  className="mt-1.5 h-10 w-full border border-[#d6d1c7] bg-white px-3 text-[13px] text-[#1c1914] focus:border-[#1c1914] focus:outline-none"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
