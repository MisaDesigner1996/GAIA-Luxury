import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Search, ShoppingBag, X } from 'lucide-react';
import {
  CURRENCIES,
  CurrencyCode,
  formatPrice,
  Product,
  ProductCategory,
} from '../data/gaiaData';
import type { InfoModalType } from './InfoModal';

interface HeaderProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  language: 'en' | 'ar';
  onLanguageToggle: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenInfo: (type: InfoModalType) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export function Header({
  currency,
  onCurrencyChange,
  language,
  onLanguageToggle,
  bagCount,
  onOpenBag,
  onOpenInfo,
  onSelectCategory,
  onSelectProduct,
  products,
}: HeaderProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const mobileSearchWrapRef = useRef<HTMLDivElement>(null);
  const currencyWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (mobileSearchWrapRef.current && !mobileSearchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (currencyWrapRef.current && !currencyWrapRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.collection.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed)
        )
        .slice(0, 6)
    : [];

  const navItems: { label: string; category: ProductCategory }[] = [
    { label: 'SHOES & BAGS', category: 'Bags' },
    { label: 'NOTEBOOKS', category: 'Notebooks' },
    { label: 'TRAVEL LUGGAGE', category: 'Travel Luggage' },
    { label: 'PERFUMES & SCARVES', category: 'Perfumes & Scarves' },
    { label: 'HEADBAND', category: 'Headbands' },
  ];

  return (
    <>
      {/* Slim Top Announcement Bar (scrolls off so sticky mobile header stays compact) */}
      <div className="w-full border-b border-[#e6e2da] bg-[#f4ece0] px-4 py-1.5 text-center text-[11px] tracking-[0.02em] text-[#231f18] sm:text-[11.5px]">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span className="font-semibold tracking-[0.06em] uppercase">GAIA Luxury</span>
          <span className="text-[#8c6a2e]" aria-hidden="true">|</span>
          <span>Pocketino, Pyramid Bag &amp; New Bags Scarves</span>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="font-medium text-[#231f18] underline underline-offset-2 transition-colors hover:text-[#8c6a2e]"
          >
            Shop Now
          </button>
        </p>
      </div>

      <header className="sticky top-0 z-40 w-full bg-white/95 shadow-[0_1px_0_rgba(230,226,218,0.85)] backdrop-blur-md transition-shadow duration-300">
        {/* Main Header Row 1: Logo + Search + Right Utilities */}
        <div className="mx-auto flex h-[56px] max-w-[1366px] items-center justify-between gap-2 px-3 sm:h-auto sm:gap-4 sm:px-4 sm:py-3 md:gap-8 md:px-8">
          <div className="flex flex-1 items-center gap-4 md:gap-7">
            {/* Original GAIA Luxury Logo */}
            <a
              href="#top"
              aria-label="GAIA Luxury Home"
              className="flex shrink-0 items-center transition-opacity hover:opacity-85"
            >
              <img
                src="/assets/gaia/gaia-logo.png"
                alt="GAIA"
                className="h-9 w-auto object-contain sm:h-10 md:h-11"
              />
            </a>

            {/* Desktop Search Bar */}
            <div ref={searchWrapRef} className="relative hidden max-w-[490px] flex-1 sm:block">
              <div className="flex h-10 items-center border border-[#d6d1c7] bg-white px-3 transition-colors focus-within:border-[#231f18]">
                <Search className="h-4 w-4 shrink-0 text-[#5e574b]" strokeWidth={1.6} />
                <input
                  type="text"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search"
                  aria-label="Search"
                  className="w-full min-w-0 bg-transparent px-2.5 text-[13px] text-[#1e1b16] placeholder:text-[#857d70] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear"
                    className="text-[#5e574b] hover:text-[#1e1b16]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {searchFocused && trimmed.length > 0 && (
                <div className="animate-gaia-panel absolute left-0 right-0 top-[calc(100%+4px)] z-50 border border-[#e6e2da] bg-white shadow-lg">
                  {matches.length === 0 ? (
                    <p className="px-4 py-4 text-xs text-[#5e574b]">
                      &ldquo;{query}&rdquo;
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#f0ece4]">
                      {matches.map((product) => (
                        <li key={product.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectProduct(product);
                              setSearchFocused(false);
                            }}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#f7f6f3]"
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              className={`h-11 w-11 shrink-0 bg-[#f7f6f3] object-contain p-0.5 ${
                                product.blendMultiply ? 'mix-blend-multiply' : ''
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[13px] font-medium text-[#1e1b16]">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-[#5e574b]">{product.collection}</p>
                            </div>
                            <span className="shrink-0 text-xs font-medium text-[#1e1b16] tabular-nums">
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

          {/* Right Utilities */}
          <div className="flex shrink-0 items-center gap-1 text-[12.5px] text-[#3a342b] sm:gap-5">
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((o) => !o);
                setSearchFocused(true);
              }}
              aria-label="Toggle search"
              className="flex h-10 w-10 items-center justify-center text-[#1e1b16] transition-colors hover:text-[#8c6a2e] sm:hidden"
            >
              {mobileSearchOpen ? (
                <X className="h-[19px] w-[19px]" strokeWidth={1.6} />
              ) : (
                <Search className="h-[19px] w-[19px]" strokeWidth={1.5} />
              )}
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('contact')}
              className="hidden whitespace-nowrap transition-colors hover:text-[#8c6a2e] md:inline-block"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('account')}
              className="hidden whitespace-nowrap transition-colors hover:text-[#8c6a2e] md:inline-block"
            >
              My Account
            </button>
            <button
              type="button"
              onClick={onLanguageToggle}
              className="flex h-10 items-center px-1.5 text-[11.5px] font-medium whitespace-nowrap text-[#3a342b] transition-colors hover:text-[#8c6a2e] sm:hidden"
            >
              {language === 'en' ? 'العربية' : 'EN'}
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag (${bagCount})`}
              className="relative flex h-10 min-w-[40px] items-center justify-center text-[#1e1b16] transition-colors hover:text-[#8c6a2e] sm:h-auto sm:min-w-0"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span className="ml-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#231f18] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search Panel */}
        {mobileSearchOpen && (
          <div
            ref={mobileSearchWrapRef}
            className="animate-gaia-panel relative border-t border-[#e6e2da] bg-white px-4 py-3 sm:hidden"
          >
            <div className="flex h-10 items-center border border-[#d6d1c7] bg-white px-3 focus-within:border-[#231f18]">
              <Search className="h-4 w-4 shrink-0 text-[#5e574b]" strokeWidth={1.6} />
              <input
                type="text"
                autoFocus
                value={query}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full min-w-0 bg-transparent px-2.5 text-[16px] text-[#1e1b16] placeholder:text-[#857d70] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="p-1 text-[#5e574b] hover:text-[#1e1b16]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            {searchFocused && trimmed.length > 0 && (
              <div className="mt-2 max-h-[50dvh] overflow-y-auto border border-[#e6e2da] bg-white shadow-lg">
                {matches.length === 0 ? (
                  <p className="px-4 py-3.5 text-center text-xs text-[#5e574b]">
                    No items found for &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  <ul className="divide-y divide-[#f0ece4]">
                    {matches.map((product) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(product);
                            setSearchFocused(false);
                            setMobileSearchOpen(false);
                          }}
                          className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-[#f7f6f3]"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className={`h-11 w-11 shrink-0 bg-[#f7f6f3] object-contain p-0.5 ${
                              product.blendMultiply ? 'mix-blend-multiply' : ''
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-medium text-[#1e1b16]">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-[#5e574b]">{product.collection}</p>
                          </div>
                          <span className="shrink-0 text-xs font-medium text-[#1e1b16] tabular-nums">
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
        )}

        {/* Main Header Row 2: Nav Strip */}
        <nav aria-label="Primary categories" className="border-y border-[#e6e2da] bg-white sm:border-t-0">
          <div className="mx-auto flex max-w-[1366px] items-center justify-between gap-4 px-4 md:px-8">
            <div className="no-scrollbar flex items-center gap-5 overflow-x-auto py-2.5 sm:gap-6">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onSelectCategory(item.category)}
                  className="shrink-0 whitespace-nowrap text-[11.5px] font-medium tracking-[0.04em] text-[#3a342b] underline-offset-4 transition-colors hover:text-[#1e1b16] hover:underline sm:text-[12px]"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="hidden shrink-0 items-center gap-4 py-1.5 text-[12px] text-[#3a342b] sm:flex">
              {/* Currency Switcher */}
              <div ref={currencyWrapRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCurrencyOpen((o) => !o)}
                  className="flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#1e1b16]"
                >
                  <span className="tabular-nums">{currency}</span>
                  <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                {currencyOpen && (
                  <div className="animate-gaia-panel absolute right-0 top-[calc(100%+6px)] z-50 w-24 border border-[#e6e2da] bg-white py-1 shadow-md">
                    {CURRENCIES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          onCurrencyChange(c.code);
                          setCurrencyOpen(false);
                        }}
                        className={`block w-full px-3 py-1.5 text-left text-xs transition-colors hover:bg-[#f7f6f3] ${
                          c.code === currency ? 'font-semibold text-[#8c6a2e]' : 'text-[#3a342b]'
                        }`}
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onLanguageToggle}
                className="hidden whitespace-nowrap transition-colors hover:text-[#8c6a2e] md:inline-block"
              >
                {language === 'en' ? 'العربية' : 'EN'}
              </button>

              <button
                type="button"
                onClick={() => onOpenInfo('about')}
                className="hidden whitespace-nowrap transition-colors hover:text-[#8c6a2e] md:inline-block"
              >
                About us
              </button>

              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                className="whitespace-nowrap bg-[#f4ece0] px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#8c6a2e] uppercase transition-colors hover:bg-[#e5d8be] hover:text-[#231f18]"
              >
                Concierge
              </button>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
