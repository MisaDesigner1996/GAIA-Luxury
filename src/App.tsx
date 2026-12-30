import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import {
  ALL_FEATURED_IDS,
  CATALOG_TABS,
  CATEGORY_LABELS,
  CONTACT_INFO,
  CurrencyCode,
  formatPrice,
  Product,
  ProductCategory,
  PRODUCTS,
} from './data/gaiaData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { InfoModal, InfoModalType } from './components/InfoModal';
import { OptionTwoCharlesKeith } from './components/OptionTwoCharlesKeith';
import { OptionThreeLouisVuitton } from './components/OptionThreeLouisVuitton';
import { OptionFourJashanmal } from './components/OptionFourJashanmal';
import { Reveal } from './components/Reveal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ImageMotionPolish } from './components/ImageMotionPolish';

const OPTION_ONE_HD_FILES = new Set([
  'bagscarf-feathers.jpg',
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
  'hero-right-pocketino.jpg',
  'luggage-black.jpg',
  'luggage-gold.jpg',
  'luggage-pink.jpg',
  'luggage-silver.jpg',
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

function toOptionOneHd(src: string): string {
  const prefix = '/assets/gaia/';
  if (!src.startsWith(prefix)) return src;
  const filename = src.slice(prefix.length);
  return OPTION_ONE_HD_FILES.has(filename) ? `${prefix}hd/${filename}` : src;
}

export default function App() {
  const [activeOption, setActiveOption] = useState<'option1' | 'option2' | 'option3' | 'option4'>('option4');
  const [currency, setCurrency] = useState<CurrencyCode>('BHD');
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [activeTab, setActiveTab] = useState<ProductCategory>('All');
  const [carouselPage, setCarouselPage] = useState(0);
  const [showAllExpanded, setShowAllExpanded] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const catalogRef = useRef<HTMLElement>(null);

  const optionOneProducts = useMemo(
    () => PRODUCTS.map((p) => ({ ...p, image: toOptionOneHd(p.image) })),
    []
  );

  const tabProducts = useMemo(() => {
    if (activeTab === 'All') {
      const byId = new Map(optionOneProducts.map((p) => [p.id, p]));
      return ALL_FEATURED_IDS.map((id) => byId.get(id)).filter(Boolean) as Product[];
    }
    return optionOneProducts.filter((p) => p.category === activeTab);
  }, [activeTab, optionOneProducts]);

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(tabProducts.length / pageSize));
  const safePage = Math.min(carouselPage, totalPages - 1);

  const displayedProducts = showAllExpanded
    ? tabProducts
    : tabProducts.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const jumpToCategory = (category: ProductCategory) => {
    setActiveTab(category);
    setCarouselPage(0);
    setShowAllExpanded(false);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddToBag = (product: Product, quantity: number) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setBagItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const bagCount = bagItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <ScrollProgressBar />
      <ImageMotionPolish activeOption={activeOption} />
      {activeOption === 'option4' ? (
        <div key="opt4" className="animate-gaia-option">
          <OptionFourJashanmal
            currency={currency}
            onCurrencyChange={setCurrency}
            language={language}
            onLanguageToggle={() => setLanguage((l) => (l === 'en' ? 'ar' : 'en'))}
            bagCount={bagCount}
            onOpenBag={() => setBagOpen(true)}
            onOpenInfo={setInfoModal}
            onSelectProduct={setSelectedProduct}
          />
        </div>
      ) : activeOption === 'option3' ? (
        <div key="opt3" className="animate-gaia-option">
          <OptionThreeLouisVuitton
            currency={currency}
            onCurrencyChange={setCurrency}
            language={language}
            onLanguageToggle={() => setLanguage((l) => (l === 'en' ? 'ar' : 'en'))}
            bagCount={bagCount}
            onOpenBag={() => setBagOpen(true)}
            onOpenInfo={setInfoModal}
            onSelectProduct={setSelectedProduct}
          />
        </div>
      ) : activeOption === 'option2' ? (
        <div key="opt2" className="animate-gaia-option">
          <OptionTwoCharlesKeith
            currency={currency}
            onCurrencyChange={setCurrency}
            language={language}
            onLanguageToggle={() => setLanguage((l) => (l === 'en' ? 'ar' : 'en'))}
            bagCount={bagCount}
            onOpenBag={() => setBagOpen(true)}
            onOpenInfo={setInfoModal}
            onSelectProduct={setSelectedProduct}
          />
        </div>
      ) : (
        <div key="opt1" id="top" className="min-h-screen bg-white text-[#1e1b16] animate-gaia-option">
          <Header
            currency={currency}
            onCurrencyChange={setCurrency}
            language={language}
            onLanguageToggle={() => setLanguage((l) => (l === 'en' ? 'ar' : 'en'))}
            bagCount={bagCount}
            onOpenBag={() => setBagOpen(true)}
            onOpenInfo={setInfoModal}
            onSelectCategory={jumpToCategory}
            onSelectProduct={setSelectedProduct}
            products={optionOneProducts}
          />

      <main>
        {/* 1. HERO — Full-Width Two-Image Split Banner (Two Separate Provided Images) */}
        <section className="relative h-[420px] w-full overflow-hidden bg-[#1a1714] sm:h-[380px] md:h-[420px] lg:h-[460px]">
          <div className="grid h-full w-full grid-cols-1 grid-rows-2 sm:grid-cols-2 sm:grid-rows-1">
            <div className="group relative h-full w-full overflow-hidden bg-[#e7d6be]">
              <img
                src="/assets/aistudio/image_c1a76b9b.png"
                alt="GAIA Luxury metallic embossed travel luggage collection"
                referrerPolicy="no-referrer"
                className="animate-gaia-hero-img h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="group relative h-full w-full overflow-hidden bg-[#470a10]">
              <img
                src="/assets/aistudio/image_91847bc5.png"
                alt="GAIA Luxury burgundy croc tote with crystal strap"
                referrerPolicy="no-referrer"
                style={{ animationDelay: '110ms' }}
                className="animate-gaia-hero-img h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Measured Contrast Scrim for Crisp Centered Editorial Typography */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-black/28 to-black/38" />

          {/* Centered Hero Overlay Across Both Panels */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
            <h1 className="font-serif text-[42px] font-normal uppercase leading-[1.06] tracking-[0.04em] animate-gaia-rise sm:text-6xl lg:text-[72px]">
              Pocketino
            </h1>
            <button
              type="button"
              onClick={() => jumpToCategory('Bags')}
              style={{ animationDelay: '120ms' }}
              className="gaia-btn mt-4 h-11 min-w-[180px] bg-white px-9 text-[11px] font-semibold tracking-[0.16em] text-[#231f18] uppercase hover:bg-[#f4ece0] animate-gaia-rise sm:mt-6 sm:min-w-[200px] sm:px-10"
            >
              SHOP NOW
            </button>
          </div>
        </section>

        {/* 2. THREE-COLUMN EDITORIAL FEATURE ROW (Peeking horizontal swipe on mobile) */}
        <section
          id="featured-editorial"
          className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 md:px-10 md:py-16"
        >
          <div className="no-scrollbar gaia-snap-pad -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:px-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible">
            {[
              {
                title: 'Comfy Loafers',
                caption: 'SHOP HERE',
                image: '/assets/gaia/hd/editorial-comfy-loafers.jpg',
                alt: 'Comfy Loafers',
                category: 'Bags' as ProductCategory,
              },
              {
                title: 'Oro Eau de Parfum',
                caption: 'SHOP HERE',
                image: '/assets/gaia/hd/editorial-oro-parfum.jpg',
                alt: 'Oro Eau de Parfum',
                category: 'Perfumes & Scarves' as ProductCategory,
              },
              {
                title: 'M Shoes',
                caption: 'SHOP HERE',
                image: '/assets/gaia/hd/editorial-m-shoes.jpg',
                alt: 'M Shoes',
                category: 'Bags' as ProductCategory,
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                <button
                  type="button"
                  onClick={() => jumpToCategory(item.category)}
                  className="group flex w-full flex-col items-center text-center focus:outline-none"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#f7f6f3]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  <h2 className="mt-4 font-serif text-[23px] font-normal uppercase leading-tight tracking-[0.04em] text-[#1e1b16] transition-colors group-hover:text-[#8c6a2e] sm:mt-6 sm:text-[26px] md:text-[30px]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-[#5e574b] underline underline-offset-4">
                    {item.caption}
                  </p>
                </button>
              </Reveal>
            ))}
            <div className="w-1 shrink-0 md:hidden" aria-hidden="true" />
          </div>
        </section>

        {/* 3. FULL-WIDTH 50/50 SPLIT BANNER (Verbatim Old-Site Titles & Links) */}
        <section className="grid w-full grid-cols-1 lg:grid-cols-2">
          {/* Left Panel: Pyramid Bag */}
          <div className="group relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#1f1a15] sm:min-h-[420px] lg:min-h-[540px]">
            <img
              src="/assets/gaia/hd/editorial-pyramid-bag.jpg"
              alt="Pyramid Bag"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-black/40" />
            <Reveal className="relative z-10 max-w-md px-6 py-12 text-center text-white sm:px-8 sm:py-14">
              <h2 className="font-serif text-[34px] font-normal uppercase leading-[1.08] tracking-[0.04em] sm:text-[38px] md:text-[48px]">
                Pyramid Bag
              </h2>
              <button
                type="button"
                onClick={() => jumpToCategory('Bags')}
                className="gaia-btn mt-6 h-11 min-w-[190px] bg-white px-8 text-[11px] font-semibold tracking-[0.16em] text-[#231f18] uppercase hover:bg-[#f4ece0] sm:mt-7 sm:min-w-[210px] sm:px-9"
              >
                SHOP HERE
              </button>
            </Reveal>
          </div>

          {/* Right Panel: Solid Soft Champagne Panel (Derived from GAIA Gold Logo #CB9F56) */}
          <div className="flex min-h-[320px] items-center justify-center bg-[#f4ece0] sm:min-h-[400px] lg:min-h-[540px]">
            <Reveal delay={120} className="max-w-md px-6 py-12 text-center sm:px-8 sm:py-14">
              <h2 className="font-serif text-[34px] font-normal uppercase leading-[1.08] tracking-[0.04em] text-[#1e1b16] sm:text-[38px] md:text-[48px]">
                Get In Touch
              </h2>
              <p className="mt-4 text-[14px] text-[#4f473c] tabular-nums">{CONTACT_INFO.phone}</p>
              <p className="mt-1 text-[14px] text-[#4f473c]">{CONTACT_INFO.email}</p>
              <button
                type="button"
                onClick={() => setInfoModal('location')}
                className="gaia-btn mt-7 h-11 min-w-[210px] bg-[#231f18] px-9 text-[11px] font-semibold tracking-[0.16em] text-white uppercase hover:bg-[#383126]"
              >
                Location
              </button>
            </Reveal>
          </div>
        </section>

        {/* 4. TABBED PRODUCT CAROUSEL (Exact Rebag "Discover the Latest Statement-Making Styles") */}
        <section
          ref={catalogRef}
          className="mx-auto max-w-[1320px] scroll-mt-28 px-4 py-12 sm:px-6 md:px-10 md:py-20"
        >
          <div className="text-center">
            <h2 className="font-serif text-[26px] font-normal leading-tight text-[#1e1b16] sm:text-[28px] md:text-[34px]">
              BEST SELLERS
            </h2>

            {/* Clean Underline Category Tabs (Smooth horizontal swipe on mobile) */}
            <div
              role="tablist"
              aria-label="Categories"
              className="no-scrollbar -mx-4 mt-5 flex items-center justify-start gap-x-6 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:justify-center sm:gap-x-7 sm:gap-y-3 sm:px-0"
            >
              {CATALOG_TABS.map((tab) => {
                const isActive = tab === activeTab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab);
                      setCarouselPage(0);
                      setShowAllExpanded(false);
                    }}
                    className={`shrink-0 whitespace-nowrap border-b pb-1 text-[12px] tracking-[0.04em] transition-colors ${
                      isActive
                        ? 'border-[#231f18] font-medium text-[#1e1b16]'
                        : 'border-transparent text-[#5e574b] hover:text-[#1e1b16]'
                    }`}
                  >
                    {CATEGORY_LABELS[tab]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Column Product Grid with Left / Right Arrows (Hidden on mobile swipe strip) */}
          <div className="relative mt-8 sm:mt-10">
            {!showAllExpanded && totalPages > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous products"
                  onClick={() => setCarouselPage((p) => (p - 1 + totalPages) % totalPages)}
                  className="absolute -left-2 top-[42%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center text-[#3a342b] transition-colors hover:text-[#8c6a2e] sm:flex md:-left-6"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  aria-label="Next products"
                  onClick={() => setCarouselPage((p) => (p + 1) % totalPages)}
                  className="absolute -right-2 top-[42%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center text-[#3a342b] transition-colors hover:text-[#8c6a2e] sm:flex md:-right-6"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </>
            )}

            <div
              key={`${activeTab}-${safePage}-${showAllExpanded}`}
              className={`${
                showAllExpanded
                  ? 'grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4'
                  : 'no-scrollbar gaia-snap-pad -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4'
              } animate-gaia-carousel`}
            >
              {displayedProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className={`group flex flex-col bg-[#f7f6f3] text-center transition-colors hover:bg-[#f2efe8] focus:outline-none ${
                    showAllExpanded
                      ? 'px-3 pb-5 pt-5 sm:px-6 sm:pb-8 sm:pt-10'
                      : 'w-[72%] shrink-0 snap-start px-5 pb-7 pt-8 sm:w-auto sm:px-6 sm:pb-8 sm:pt-10'
                  }`}
                >
                  <div className="flex aspect-square w-full items-center justify-center overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`max-h-[88%] max-w-[88%] object-contain transition-transform duration-300 ease-out group-hover:scale-105 ${
                        product.blendMultiply ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </div>
                  <p className="mt-4 text-[12px] font-semibold text-[#1e1b16] sm:mt-6 sm:text-[13px]">
                    {product.collection}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[12px] text-[#5e574b] sm:text-[13px]">{product.name}</p>
                  <p className="mt-2 text-[11.5px] font-medium text-[#8c6a2e] tabular-nums sm:text-[12px]">
                    {formatPrice(product.priceBhd, currency)}
                  </p>
                </button>
              ))}
              {!showAllExpanded && <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />}
            </div>
          </div>

          {/* Pagination Dots with Comfortable Touch Hitboxes */}
          {!showAllExpanded && totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-0.5 sm:mt-8 sm:gap-1">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View slide ${idx + 1}`}
                  onClick={() => setCarouselPage(idx)}
                  className="flex h-8 w-8 items-center justify-center focus:outline-none"
                >
                  <span
                    className={`h-2 w-2 rounded-full transition-colors ${
                      idx === safePage ? 'bg-[#231f18]' : 'bg-[#c9c3b8] hover:bg-[#8c6a2e]'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Centered Dark Action Button */}
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => {
                setShowAllExpanded((prev) => !prev);
                setCarouselPage(0);
              }}
              className="h-11 min-w-[200px] bg-[#231f18] px-10 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#383126]"
            >
              {showAllExpanded ? 'Show Less' : 'Shop All'}
            </button>
          </div>
        </section>

        {/* 5. FULL-WIDTH BOTTOM SPLIT FEATURE BANNER (Verbatim Old-Site Titles & Links) */}
        <section className="w-full bg-[#ece8e1]">
          <div className="mx-auto grid max-w-[1366px] grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center sm:px-8 sm:py-16 lg:col-span-5 lg:items-start lg:pl-20 lg:pr-12 lg:text-left">
              <h2 className="font-serif text-[32px] font-normal leading-tight text-[#1e1b16] sm:text-[36px] md:text-[42px]">
                CARRY ON SUITCASES
              </h2>
              <button
                type="button"
                onClick={() => jumpToCategory('Travel Luggage')}
                className="gaia-btn mt-6 h-11 min-w-[190px] bg-[#231f18] px-8 text-[11px] font-semibold tracking-[0.16em] text-white uppercase hover:bg-[#383126] sm:mt-7 sm:min-w-[200px] sm:px-9"
              >
                SHOP HERE
              </button>
            </div>

            <div className="grid aspect-[4/2.6] w-full grid-cols-2 sm:aspect-auto sm:min-h-[360px] lg:col-span-7 lg:min-h-[440px]">
              <div className="relative overflow-hidden">
                <img
                  src="/assets/gaia/hd/luggage-gold.jpg"
                  alt="METALLIC GOLD SUITCASE"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="relative overflow-hidden">
                <img
                  src="/assets/gaia/hd/luggage-black.jpg"
                  alt="METALLIC BLACK SUITCASE"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onSelectCategory={jumpToCategory}
        onOpenBag={() => setBagOpen(true)}
        onOpenInfo={setInfoModal}
      />

        </div>
      )}

      {/* Floating WhatsApp Button (Matches Original GAIA Luxury Website) */}
      <a
        href={CONTACT_INFO.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with GAIA Luxury Concierge on WhatsApp"
        className="gaia-float-bottom fixed right-3.5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1ebe5d] sm:right-4 sm:h-12 sm:w-12"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.9} />
      </a>

      {/* Discreet Design Option Switcher (Compact & scrollable on narrow mobile screens) */}
      <div
        role="group"
        aria-label="Switch homepage design option"
        className="no-scrollbar gaia-float-bottom fixed left-3.5 z-40 inline-flex max-w-[calc(100vw-76px)] items-center overflow-x-auto border border-[#d6d1c7] bg-white/95 p-1 shadow-md backdrop-blur-sm sm:left-4 sm:max-w-none"
      >
        {(
          [
            ['option1', 'Option 1', 'Opt 1'],
            ['option2', 'Option 2', 'Opt 2'],
            ['option3', 'Option 3', 'Opt 3'],
            ['option4', 'Option 4', 'Opt 4'],
          ] as const
        ).map(([opt, label, shortLabel]) => (
          <button
            key={opt}
            type="button"
            onClick={() => {
              setActiveOption(opt);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`shrink-0 whitespace-nowrap px-2.5 py-1.5 text-[10px] font-medium tracking-[0.05em] uppercase transition-all duration-200 sm:px-3 sm:text-[11px] sm:tracking-[0.06em] ${
              activeOption === opt
                ? 'bg-[#231f18] text-white'
                : 'text-[#5e574b] hover:text-[#1e1b16]'
            }`}
          >
            <span className="sm:hidden">{shortLabel}</span>
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Shared Interactive Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />
      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        currency={currency}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
      />
      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />
    </>
  );
}
