import { FormEvent, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Gem,
  Globe,
  Headphones,
  Instagram,
  Menu,
  Pause,
  Play,
  Search,
  ShoppingBag,
  User,
  Volume2,
  VolumeX,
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
import { FooterAccordion } from './FooterAccordion';
import { PaymentLogos } from './PaymentLogos';
import { Reveal } from './Reveal';
import { lockBodyScroll } from '../utils/scrollLock';

interface OptionOneWonderProps {
  currency: CurrencyCode;
  onCurrencyChange: (code: CurrencyCode) => void;
  language: 'en' | 'ar';
  onLanguageToggle: () => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenInfo: (type: InfoModalType) => void;
  onSelectProduct: (product: Product) => void;
  staticCapture?: boolean;
}

const OPT1_HD_FILES = new Set([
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
  return OPT1_HD_FILES.has(filename) ? `${prefix}hd/${filename}` : src;
}

const TICKER_ITEMS = [
  'Crafted in the Kingdom of Bahrain',
  'Shipping in 8 Global Currencies',
  'Personal Concierge Available Daily',
  'Signature Pocketino & Pyramid Bag',
];

const MINI_CATEGORIES: { label: string; image: string; tab: ProductCategory; multiply?: boolean }[] = [
  { label: 'Bags', image: '/assets/gaia/hd/best-mini-pocketino.jpg', tab: 'Bags', multiply: true },
  { label: 'Notebooks', image: '/assets/gaia/hd/notebook-black.jpg', tab: 'Notebooks', multiply: true },
  { label: 'Suitcases', image: '/assets/gaia/hd/luggage-black.jpg', tab: 'Travel Luggage', multiply: false },
  { label: 'Perfumes', image: '/assets/gaia/hd/perfume-oro.jpg', tab: 'Perfumes & Scarves', multiply: false },
];

const TRIO_STORIES = [
  {
    title: 'COMFY LOAFERS',
    caption: 'It is time to refresh with effortless elegance.',
    cta: 'Shop Shoes & Bags',
    image: '/assets/gaia/hd/editorial-comfy-loafers.jpg',
    tab: 'Bags' as ProductCategory,
    objectPos: 'object-center',
  },
  {
    title: 'PYRAMID BAG',
    caption: 'Architectural form meets hand-finished detail.',
    cta: 'Shop Handbags',
    image: '/assets/gaia/hd/editorial-pyramid-bag.jpg',
    tab: 'Bags' as ProductCategory,
    objectPos: 'object-center',
  },
  {
    title: 'SILK SCARVES',
    caption: 'Fluid drape stamped with the signature GAIA emblem.',
    cta: 'Shop Scarves',
    image: '/assets/gaia/hd/scarf-arabesque.jpg',
    tab: 'Perfumes & Scarves' as ProductCategory,
    objectPos: 'object-top',
  },
];

const SHOWCASE_TABS: { key: ProductCategory; label: string }[] = [
  { key: 'All', label: 'Best Sellers' },
  { key: 'Bags', label: 'Shoes & Bags' },
  { key: 'Perfumes & Scarves', label: 'Perfumes & Scarves' },
  { key: 'Headbands', label: 'Headbands' },
];

const SWATCH_COLORS: Record<string, string[]> = {
  Bags: ['#1e5b52', '#cb9f56', '#2a5f6f'],
  Notebooks: ['#6e1f2d', '#1b1b1b', '#2d5741'],
  'Travel Luggage': ['#c6a46d', '#1f1f1f', '#cfa39b'],
  'Perfumes & Scarves': ['#b58a4d', '#d97fa2', '#304e6e'],
  Headbands: ['#e3cab0', '#167054', '#7a2534'],
};

const HOUSE_MARKS: Array<{
  id: string;
  label: string;
  tab: ProductCategory;
}> = [
  { id: 'pocketino', label: 'POCKETINO', tab: 'Bags' },
  { id: 'pyramid', label: 'PYRAMID', tab: 'Bags' },
  { id: 'oro', label: 'Oro', tab: 'Perfumes & Scarves' },
  { id: 'eden', label: 'eden', tab: 'Perfumes & Scarves' },
  { id: 'arabesque', label: 'ARABESQUE', tab: 'Perfumes & Scarves' },
  { id: 'crystal', label: 'CRYSTAL', tab: 'Headbands' },
  { id: 'voyage', label: 'VOYAGE', tab: 'Travel Luggage' },
];

function HouseLineMark({ id }: { id: string }) {
  switch (id) {
    case 'pocketino':
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 22 18"
            className="h-[15px] w-[19px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <rect x="1.5" y="4.5" width="19" height="12" rx="0.8" />
            <path d="M1.5 5.2L11 11.4L20.5 5.2" />
            <path d="M7.5 4.5C7.5 2.4 9.1 1.2 11 1.2C12.9 1.2 14.5 2.4 14.5 4.5" />
          </svg>
          <span className="font-wt-serif text-[19px] font-semibold uppercase leading-none tracking-[0.12em] sm:text-[21px]">
            Pocketino
          </span>
        </span>
      );
    case 'pyramid':
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 18"
            className="h-[15px] w-[17px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M10 1.6L18.5 16.2H1.5L10 1.6Z" />
            <path d="M10 1.6V16.2" />
          </svg>
          <span className="font-wt-display text-[15px] uppercase leading-none tracking-[0.26em] sm:text-[16px]">
            Pyramid
          </span>
        </span>
      );
    case 'oro':
      return (
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-[1px] w-4 bg-current opacity-60" />
          <span className="font-wt-serif text-[25px] font-medium leading-none tracking-[0.04em] sm:text-[28px]">
            Oro
          </span>
          <span aria-hidden="true" className="h-[1px] w-4 bg-current opacity-60" />
        </span>
      );
    case 'eden':
      return (
        <span className="inline-flex items-center gap-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 18 18"
            className="h-[14px] w-[14px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          >
            <path d="M9 16V8.5" />
            <path d="M9 10.5C9 6.5 12 4.5 15.2 4.2C14.8 7.8 12.6 10.2 9 10.5Z" />
            <path d="M9 10.5C9 6.5 6 4.5 2.8 4.2C3.2 7.8 5.4 10.2 9 10.5Z" />
          </svg>
          <span className="font-wt-display text-[21px] font-normal lowercase leading-none tracking-[0.08em] sm:text-[23px]">
            eden
          </span>
        </span>
      );
    case 'arabesque':
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-[15px] w-[15px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          >
            <rect x="10" y="2" width="11.3" height="11.3" transform="rotate(45 10 2)" />
            <rect x="4.3" y="4.3" width="11.4" height="11.4" />
            <circle cx="10" cy="10" r="1.4" fill="currentColor" stroke="none" />
          </svg>
          <span className="font-wt-serif text-[18px] font-medium uppercase leading-none tracking-[0.22em] sm:text-[19px]">
            Arabesque
          </span>
        </span>
      );
    case 'crystal':
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 18 18"
            className="h-[15px] w-[15px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          >
            <polygon points="5,2 13,2 16,6 16,12 13,16 5,16 2,12 2,6" />
            <polygon points="6.5,5 11.5,5 13,7 13,11 11.5,13 6.5,13 5,11 5,7" />
          </svg>
          <span className="font-wt-serif text-[18px] font-light uppercase leading-none tracking-[0.22em] sm:text-[20px]">
            Crystal
          </span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-[15px] w-[15px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          >
            <circle cx="10" cy="10" r="8" />
            <path d="M10 3.2L11.7 8.3L16.8 10L11.7 11.7L10 16.8L8.3 11.7L3.2 10L8.3 8.3L10 3.2Z" />
          </svg>
          <span className="font-wt-serif text-[20px] font-medium italic uppercase leading-none tracking-[0.12em] sm:text-[22px]">
            Voyage
          </span>
        </span>
      );
  }
}

const JOURNAL_CARDS = [
  {
    title: 'EVENING CRYSTAL ACCENTS',
    excerpt: 'Hand-set matte and shiny crystal headbands crafted for understated luminosity.',
    image: '/assets/gaia/hd/headband-matte-darkblue.jpg',
    objectPos: 'object-top',
    tab: 'Headbands' as ProductCategory,
  },
  {
    title: 'THE ART OF DAILY NOTES',
    excerpt: 'Croc-embossed and zebra-finish journals bound for the modern desk and carry-on.',
    image: '/assets/gaia/hd/notebook-burgundy.jpg',
    objectPos: 'object-center',
    tab: 'Notebooks' as ProductCategory,
  },
  {
    title: 'HOW TO STYLE BAG SCARVES',
    excerpt: 'Add silken color accents in feathers, paintings, and velvet prints to any Pocketino.',
    image: '/assets/gaia/hd/bagscarf-paintings.jpg',
    objectPos: 'object-center',
    tab: 'Perfumes & Scarves' as ProductCategory,
  },
];

const PRESS_QUOTES = [
  {
    mark: 'GAIA LUXURY',
    quote:
      '“Inspired by Gaia, the mother of Earth — architectural silhouettes crafted for poise, strength, and enduring feminine elegance.”',
  },
  {
    mark: 'BAHRAIN HERITAGE',
    quote:
      '“Every signature line — from Pocketino and Pyramid Bag to Oro Eau de Parfum — balances refined structure with timeless femininity.”',
  },
];

const COMMUNITY_PHOTOS = [
  { image: '/assets/gaia/hd/hero-left-pocketino.jpg', alt: 'Pocketino coastal sand', id: 'mini-pocketino-avocado' },
  { image: '/assets/gaia/hd/scarf-arabesque.jpg', alt: 'Arabesque silk scarf', id: 'scarf-arabesque', top: true },
  { image: '/assets/gaia/hd/headband-matte-champagne.jpg', alt: 'Matte Crystal Champagne headband', id: 'headband-matte-champagne', top: true },
  { image: '/assets/gaia/hd/luggage-black.jpg', alt: 'Metallic Black suitcase', id: 'luggage-black' },
  { image: '/assets/gaia/hd/bagscarf-velvet.jpg', alt: 'Velvet bag scarf', id: 'bagscarf-velvet' },
  { image: '/assets/gaia/hd/perfume-arabian-knight.jpg', alt: 'Arabian Knight perfume', id: 'perfume-arabian-knight' },
];

export function OptionOneWonder({
  currency,
  onCurrencyChange,
  language,
  onLanguageToggle,
  bagCount,
  onOpenBag,
  onOpenInfo,
  onSelectProduct,
  staticCapture = false,
}: OptionOneWonderProps) {
  const hdProducts = useMemo(
    () => PRODUCTS.map((p) => ({ ...p, image: toHd(p.image) })),
    []
  );
  const byId = useMemo(() => new Map(hdProducts.map((p) => [p.id, p])), [hdProducts]);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currencyOpen, setCurrencyOpen] = useState(false);

  const [inspirationIdx, setInspirationIdx] = useState(0);
  const [reverseIdx, setReverseIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<ProductCategory>('All');
  const [campaignPaused, setCampaignPaused] = useState(false);
  const [socialIdx, setSocialIdx] = useState(2);
  const [socialPaused, setSocialPaused] = useState(false);
  const [socialMuted, setSocialMuted] = useState(true);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [railProgress, setRailProgress] = useState(0.32);

  const catalogRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const productRailRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const heroAnchorRef = useRef<HTMLParagraphElement>(null);
  const morphWordmarkRef = useRef<HTMLAnchorElement>(null);
  const headerLogoRef = useRef<HTMLAnchorElement>(null);

  const inspirationSlides = useMemo(
    () => [
      {
        product: byId.get('mini-pocketino-avocado') ?? hdProducts[0],
        editorial: '/assets/gaia/hd/hero-left-pocketino.jpg',
        alt: 'Pocketino handbag on sunlit coast',
      },
      {
        product: byId.get('pyramid-micro-gold') ?? hdProducts[1],
        editorial: '/assets/gaia/hd/editorial-pyramid-bag.jpg',
        alt: 'Pyramid Micro Bag collection',
      },
      {
        product: byId.get('pyramid-micro-python') ?? hdProducts[2],
        editorial: '/assets/gaia/hd/editorial-m-shoes.jpg',
        alt: 'M Shoes editorial pairing',
      },
    ],
    [byId, hdProducts]
  );

  const reverseSlides = useMemo(
    () => [
      {
        product: byId.get('headband-matte-champagne') ?? hdProducts[0],
        editorial: '/assets/gaia/hd/headband-matte-champagne.jpg',
        alt: 'Matte Crystal Champagne headband',
      },
      {
        product: byId.get('scarf-deco') ?? hdProducts[0],
        editorial: '/assets/gaia/hd/scarf-deco.jpg',
        alt: 'Deco silk scarf',
      },
      {
        product: byId.get('scarf-chain') ?? hdProducts[0],
        editorial: '/assets/gaia/hd/scarf-chain.jpg',
        alt: 'Chain silk scarf',
      },
    ],
    [byId, hdProducts]
  );

  const socialSlides = useMemo(
    () => [
      {
        image: '/assets/gaia/hd/scarf-deco.jpg',
        product: byId.get('scarf-deco') ?? hdProducts[0],
        label: 'Deco Scarf',
      },
      {
        image: '/assets/gaia/hd/headband-matte-gold.jpg',
        product: byId.get('headband-matte-gold') ?? hdProducts[0],
        label: 'Matte Crystal Gold',
      },
      {
        image: '/assets/gaia/hd/headband-shiny-jade.jpg',
        product: byId.get('headband-shiny-jade') ?? hdProducts[0],
        label: 'Shiny Crystal Jade',
      },
      {
        image: '/assets/gaia/hd/headband-matte-burgundy.jpg',
        product: byId.get('headband-matte-burgundy') ?? hdProducts[0],
        label: 'Matte Crystal Burgundy',
      },
      {
        image: '/assets/gaia/hd/scarf-chain.jpg',
        product: byId.get('scarf-chain') ?? hdProducts[0],
        label: 'Chain Scarf',
      },
    ],
    [byId, hdProducts]
  );

  const tabProducts = useMemo(() => {
    if (activeTab === 'All') {
      const ids = [
        'mini-pocketino-avocado',
        'pyramid-micro-gold',
        'pyramid-micro-python',
        'luggage-gold',
        'perfume-oro',
        'headband-matte-champagne',
        'scarf-arabesque',
        'notebook-croco-burgundy',
      ];
      return ids.map((id) => byId.get(id)).filter(Boolean) as Product[];
    }
    return hdProducts.filter((p) => p.category === activeTab);
  }, [activeTab, byId, hdProducts]);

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

  useLayoutEffect(() => {
    if (staticCapture) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const updateMorph = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 56);

      const anchor = heroAnchorRef.current;
      const wordmark = morphWordmarkRef.current;
      const header = searchWrapRef.current;
      if (!anchor || !wordmark) return;

      const anchorRect = anchor.getBoundingClientRect();
      const naturalH = Math.max(1, anchorRect.height);
      const startCenterY = anchorRect.top + y + naturalH / 2;
      const isDesktop = window.innerWidth >= 640;
      const headerH = isDesktop ? 68 : 60;
      const targetCenterY = headerH / 2;
      const targetH = isDesktop ? 26 : 21;
      const targetScale = Math.min(0.45, Math.max(0.11, targetH / naturalH));

      const rawP = Math.min(1, Math.max(0, y / 220));
      const p = prefersReduced ? (y > 56 ? 1 : 0) : rawP;
      const eased = prefersReduced ? p : 1 - Math.pow(1 - p, 1.35);

      const currentCenterY = startCenterY + (targetCenterY - startCenterY) * eased;
      const currentScale = 1 + (targetScale - 1) * eased;
      const scaledTop = currentCenterY - (naturalH * currentScale) / 2;

      // Sync header surface & wordmark ink seamlessly so contrast is always crisp
      const headerBgT = prefersReduced ? (y > 56 ? 1 : 0) : Math.min(1, Math.max(0, (y - 36) / 72));
      const navInkT = prefersReduced
        ? headerBgT
        : Math.min(1, Math.max(0, (headerBgT - 0.35) / 0.45));
      if (header) {
        const navR = Math.round(255 + (30 - 255) * navInkT);
        const navG = Math.round(255 + (27 - 255) * navInkT);
        const navB = Math.round(255 + (22 - 255) * navInkT);
        header.style.backgroundColor = `rgba(255, 255, 255, ${headerBgT.toFixed(3)})`;
        header.style.backgroundImage = headerBgT > 0.02 ? 'none' : '';
        header.style.borderBottomColor = `rgba(229, 224, 215, ${headerBgT.toFixed(3)})`;
        header.style.color = `rgb(${navR}, ${navG}, ${navB})`;
        header.style.top = `${Math.max(0, 29 - Math.min(29, y))}px`;
      }

      const colorT = prefersReduced
        ? p
        : Math.max(
            navInkT,
            Math.min(1, Math.max(0, (headerH + 10 - scaledTop) / (naturalH * currentScale * 0.55 + 16)))
          );
      const r = Math.round(255 + (30 - 255) * colorT);
      const g = Math.round(255 + (27 - 255) * colorT);
      const b = Math.round(255 + (22 - 255) * colorT);
      const alpha = (0.95 + 0.05 * colorT).toFixed(3);
      const shadowAlpha = Math.max(0, 0.2 * (1 - colorT * 1.5)).toFixed(3);

      const headerLogo = headerLogoRef.current;
      if (headerLogo) {
        const logoOpacity = prefersReduced ? (y > 56 ? 0 : 1) : Math.max(0, 1 - y / 52);
        headerLogo.style.opacity = logoOpacity.toFixed(3);
        headerLogo.style.pointerEvents = logoOpacity > 0.2 ? 'auto' : 'none';
      }

      wordmark.style.transform = `translate3d(-50%, ${currentCenterY - naturalH / 2}px, 0) scale(${currentScale})`;
      wordmark.style.color = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      wordmark.style.textShadow = colorT >= 0.85 ? 'none' : `0 2px 20px rgba(0, 0, 0, ${shadowAlpha})`;
      wordmark.style.pointerEvents = p > 0.7 ? 'auto' : 'none';
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateMorph);
    };

    updateMorph();
    let mounted = true;
    document.fonts?.ready.then(() => {
      if (mounted) updateMorph();
    });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      mounted = false;
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [staticCapture]);

  useEffect(() => {
    if (!menuOpen) return;
    return lockBodyScroll();
  }, [menuOpen]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const jumpToTab = (tab: ProductCategory) => {
    setActiveTab(tab);
    setMenuOpen(false);
    setSearchOpen(false);
    if (productRailRef.current) productRailRef.current.scrollLeft = 0;
    setRailProgress(0.32);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRailScroll = () => {
    const el = productRailRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    setRailProgress(0.32 + Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) * 0.68);
  };

  const scrollProducts = (dir: 'prev' | 'next') => {
    const el = productRailRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.65);
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const activeInspiration = inspirationSlides[inspirationIdx] ?? inspirationSlides[0];
  const activeReverse = reverseSlides[reverseIdx] ?? reverseSlides[0];
  const activeSocial = socialSlides[socialIdx] ?? socialSlides[0];
  const oroProduct = byId.get('perfume-oro') ?? hdProducts[0];
  const edenProduct = byId.get('perfume-eden') ?? hdProducts[1];

  return (
    <div id="top-opt1" className="min-h-screen bg-white text-[#1e1b16]">
      {/* 1. Slim Light Auto-Scrolling Announcement Ticker Bar */}
      <div className="gaia-marquee-wrap h-[29px] overflow-hidden border-b border-[#ece7de] bg-[#faf9f6] text-[10.5px] font-medium tracking-[0.04em] text-[#3a342b]">
        <div
          className="gaia-marquee-track h-full items-center"
          style={{ animationDuration: '30s' }}
        >
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1 ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {[0, 1].map((repeatIndex) =>
                TICKER_ITEMS.map((item) => (
                  <span
                    key={`${dupIndex}-${repeatIndex}-${item}`}
                    className="mr-14 inline-block shrink-0 whitespace-nowrap sm:mr-20"
                  >
                    {item}
                  </span>
                ))
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Overlay Transparent Header -> Smoothly Fades to Crisp Solid White on Scroll */}
      <header
        ref={searchWrapRef}
        className={`${staticCapture ? 'absolute' : 'fixed'} left-0 right-0 z-40 border-b ${
          scrolled && !staticCapture
            ? 'top-0 border-[#e5e0d7] bg-white text-[#1e1b16]'
            : 'top-[29px] border-transparent bg-gradient-to-b from-black/38 via-black/15 to-transparent text-white'
        }`}
      >
        <div
          className="mx-auto grid h-[60px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:h-[68px] sm:px-6 lg:px-10"
        >
          {/* Left: Mobile Menu + Desktop Clean Single-Line Nav */}
          <div className="flex items-center justify-self-start gap-5">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-75 lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
              {[
                ['Shoes & Bags', 'Bags'],
                ['Notebooks', 'Notebooks'],
                ['Suitcases', 'Travel Luggage'],
                ['Perfumes', 'Perfumes & Scarves'],
                ['Headbands', 'Headbands'],
              ].map(([label, tab]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => jumpToTab(tab as ProductCategory)}
                  className="whitespace-nowrap text-[11.5px] font-medium tracking-[0.03em] underline-offset-4 transition-opacity hover:underline hover:opacity-80"
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Center Header Logo (Original GAIA logo at top, cross-fades cleanly with morphing GAIA wordmark on scroll) */}
          <a
            ref={headerLogoRef}
            href="#top-opt1"
            aria-label="GAIA Luxury Home"
            className="flex items-center justify-center justify-self-center"
          >
            <img
              src="/assets/gaia/gaia-logo.png"
              alt="GAIA Luxury"
              className="h-10 w-auto object-contain brightness-[1.06] contrast-[1.08] drop-shadow-[0_1px_6px_rgba(0,0,0,0.28)] sm:h-11"
            />
          </a>

          {/* Right Utilities */}
          <div className="flex items-center justify-self-end gap-1.5 sm:gap-3">
            <div ref={currencyRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setCurrencyOpen((o) => !o)}
                className="flex h-9 items-center gap-1 whitespace-nowrap px-1.5 text-[11px] font-medium tabular-nums transition-opacity hover:opacity-75"
              >
                <span>{currency}</span>
                <ChevronDown className="h-3 w-3" strokeWidth={1.5} />
              </button>
              {currencyOpen && (
                <div className="animate-gaia-panel absolute right-0 top-[calc(100%+4px)] z-50 w-24 border border-[#e5e0d7] bg-white py-1 text-[#1e1b16] shadow-md">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        onCurrencyChange(c.code);
                        setCurrencyOpen(false);
                      }}
                      className={`block w-full px-3 py-1.5 text-left text-[11px] hover:bg-[#f4f2ee] ${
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
              onClick={() => setSearchOpen((o) => !o)}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-75 sm:h-9 sm:w-9"
            >
              {searchOpen ? <X className="h-[17px] w-[17px]" strokeWidth={1.5} /> : <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />}
            </button>

            <button
              type="button"
              onClick={() => onOpenInfo('account')}
              aria-label="My Account"
              className="hidden h-9 w-9 items-center justify-center transition-opacity hover:opacity-75 sm:flex"
            >
              <User className="h-[17px] w-[17px]" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Shopping bag (${bagCount})`}
              className="relative flex h-10 min-w-[38px] items-center justify-center transition-opacity hover:opacity-75 sm:h-9"
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.5} />
              {bagCount > 0 && (
                <span
                  className={`ml-1 inline-flex h-[16px] min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-semibold tabular-nums ${
                    scrolled ? 'bg-[#231f18] text-white' : 'bg-white text-[#1e1b16]'
                  }`}
                >
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Inline Search Panel */}
        {searchOpen && (
          <div className="animate-gaia-panel border-y border-[#e5e0d7] bg-white px-4 py-3.5 text-[#1e1b16] shadow-lg sm:px-8">
            <div className="mx-auto max-w-[740px]">
              <div className="flex h-10 items-center border-b border-[#231f18]">
                <Search className="h-4 w-4 shrink-0 text-[#5e574b]" strokeWidth={1.5} />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Pocketino, Pyramid Bag, Perfumes, Headbands..."
                  aria-label="Search GAIA Luxury"
                  className="w-full min-w-0 bg-transparent px-3 text-[16px] text-[#1e1b16] placeholder:text-[#857d70] focus:outline-none sm:text-[13.5px]"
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
                <div className="mt-3 max-h-[50dvh] overflow-y-auto">
                  {searchMatches.length === 0 ? (
                    <p className="py-3 text-center text-[12.5px] text-[#5e574b]">
                      No items found for &ldquo;{searchQuery}&rdquo;.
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
                            className="flex w-full items-center gap-3 px-2 py-2.5 text-left transition-colors hover:bg-[#f7f6f3]"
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
      </header>

      {/* Scroll-Morphing Hero-to-Header GAIA Wordmark */}
      {!staticCapture && (
        <a
          ref={morphWordmarkRef}
          href="#top-opt1"
          aria-label="GAIA Luxury Home"
          className="font-wt-serif pointer-events-none fixed left-1/2 top-0 z-[45] origin-center select-none whitespace-nowrap pl-[0.14em] text-[21vw] font-normal uppercase leading-[0.82] tracking-[0.14em] text-white/95 will-change-transform sm:text-[16vw] lg:text-[13.8vw]"
          style={{
            transform: 'translate3d(-50%, 105px, 0) scale(1)',
            textShadow: '0 2px 20px rgba(0, 0, 0, 0.2)',
          }}
        >
          GAIA
        </a>
      )}

      <main>
        {/* 3. Full-Bleed Atmospheric Coastal Hero with Giant Centered Display Wordmark */}
        <section className="relative h-[540px] w-full overflow-hidden bg-[#2b2a29] sm:h-[640px] lg:h-[740px]">
          <img
            src="/assets/gaia/hd/hero-right-pocketino.jpg"
            alt="GAIA Luxury Pocketino handbag resting by the sunlit sea with roses"
            referrerPolicy="no-referrer"
            className="animate-gaia-hero-img h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/32 via-black/14 to-black/52"
            aria-hidden="true"
          />

          {/* Anchor Preserving Exact Initial GAIA Wordmark Position & Size */}
          <div className="pointer-events-none absolute inset-x-0 top-[76px] flex justify-center px-4 sm:top-[84px] lg:top-[88px]">
            <p
              ref={heroAnchorRef}
              aria-hidden={!staticCapture ? 'true' : undefined}
              className={`font-wt-serif select-none whitespace-nowrap pl-[0.14em] text-[21vw] font-normal uppercase leading-[0.82] tracking-[0.14em] sm:text-[16vw] lg:text-[13.8vw] ${
                staticCapture ? 'visible text-white/95' : 'invisible'
              }`}
              style={staticCapture ? { textShadow: '0 2px 20px rgba(0, 0, 0, 0.2)' } : undefined}
            >
              GAIA
            </p>
          </div>

          {/* Lower-Center Editorial Statement & Dual Underlined Links */}
          <div className="absolute inset-x-0 bottom-10 flex flex-col items-center px-6 text-center text-white sm:bottom-14 lg:bottom-16">
            <p className="text-[11px] font-medium tracking-[0.12em] text-white/90 animate-gaia-rise sm:text-[12px]">
              Refining Your Elegance
            </p>
            <h1
              style={{ animationDelay: '70ms' }}
              className="font-wt-display mt-2 text-[28px] font-normal uppercase leading-[1.08] tracking-[0.06em] text-white animate-gaia-rise sm:text-[40px] lg:text-[48px]"
            >
              Confidence in Motion
            </h1>
            <div
              style={{ animationDelay: '130ms' }}
              className="mt-4 flex items-center justify-center gap-6 text-[11.5px] font-medium tracking-[0.04em] text-white animate-gaia-rise"
            >
              <button
                type="button"
                onClick={() => jumpToTab('Bags')}
                className="gaia-link-underline"
              >
                Shop Bags
              </button>
              <button
                type="button"
                onClick={() => jumpToTab('Travel Luggage')}
                className="gaia-link-underline"
              >
                Shop Suitcases
              </button>
            </div>
          </div>
        </section>

        {/* 4. Flush 50/50 Split Campaign Banner */}
        <section className="grid w-full grid-cols-1 gap-0 md:grid-cols-2">
          <button
            type="button"
            onClick={() => jumpToTab('Bags')}
            className="group relative block aspect-[4/3.6] w-full overflow-hidden bg-[#1e1b16] text-center focus:outline-none md:aspect-[4/3.5]"
          >
            <img
              src="/assets/gaia/hd/editorial-m-shoes.jpg"
              alt="M Shoes collection"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/62 via-black/14 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-8 px-6 text-white sm:bottom-10">
              <h2 className="font-wt-display text-[20px] uppercase tracking-[0.08em] sm:text-[23px]">
                M Shoes
              </h2>
              <span className="gaia-link-underline mt-1.5 inline-block text-[11.5px] font-medium text-white/95">
                Shop The Collection
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => jumpToTab('Bags')}
            className="group relative block aspect-[4/3.6] w-full overflow-hidden bg-[#3a0d12] text-center focus:outline-none md:aspect-[4/3.5]"
          >
            <img
              src="/assets/aistudio/image_91847bc5.png"
              alt="New burgundy croc handbag with crystal strap"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/62 via-black/14 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-8 px-6 text-white sm:bottom-10">
              <h2 className="font-wt-display text-[20px] uppercase tracking-[0.08em] sm:text-[23px]">
                New Bags
              </h2>
              <span className="gaia-link-underline mt-1.5 inline-block text-[11.5px] font-medium text-white/95">
                Shop New Arrivals
              </span>
            </div>
          </button>
        </section>

        {/* 5. Centered 4-Thumbnail Mini Category Strip */}
        <section className="mx-auto max-w-[900px] px-5 py-12 text-center sm:py-16">
          <p className="font-wt-display text-[11px] uppercase tracking-[0.16em] text-[#5e574b]">
            Explore This Season&rsquo;s Newest Collections
          </p>
          <div className="mx-auto mt-8 grid max-w-[660px] grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {MINI_CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => jumpToTab(cat.tab)}
                className="group flex flex-col items-center gap-3 focus:outline-none"
              >
                <div className="flex aspect-[3/3.4] w-full max-w-[118px] items-center justify-center overflow-hidden bg-[#faf9f6]">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    referrerPolicy="no-referrer"
                    className={`h-[88%] w-[88%] object-contain transition-transform duration-300 group-hover:scale-105 ${
                      cat.multiply ? 'mix-blend-multiply' : ''
                    }`}
                  />
                </div>
                <span className="text-[11.5px] font-medium text-[#1e1b16] transition-colors group-hover:text-[#8c6a2e]">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 6. 3-Column Editorial Story Grid (Exact VELOUR Trio) */}
        <section className="grid w-full grid-cols-1 gap-x-[2px] gap-y-10 bg-white md:grid-cols-3 md:gap-y-0">
          {TRIO_STORIES.map((story) => (
            <button
              key={story.title}
              type="button"
              onClick={() => jumpToTab(story.tab)}
              className="group flex flex-col text-center focus:outline-none"
            >
              <div className="aspect-[4/4.4] w-full overflow-hidden bg-[#f4f2ee]">
                <img
                  src={story.image}
                  alt={story.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${story.objectPos}`}
                />
              </div>
              <div className="px-6 pb-8 pt-6">
                <h2 className="font-wt-display text-[13px] uppercase tracking-[0.12em] text-[#1e1b16]">
                  {story.title}
                </h2>
                <p className="mt-1.5 text-[12px] text-[#5e574b]">{story.caption}</p>
                <span className="gaia-link-underline mt-2.5 inline-block text-[11px] font-medium text-[#1e1b16]">
                  {story.cta}
                </span>
              </div>
            </button>
          ))}
        </section>

        {/* 7. Asymmetric Split Showcase: "DISCOVER STYLING INSPIRATION." */}
        <section className="w-full pt-10 sm:pt-14">
          <div className="px-5 pb-8 text-center sm:pb-10">
            <p className="text-[11px] text-[#5e574b]">A glimpse into the world of modern elegance.</p>
            <h2 className="font-wt-display mt-2 text-[22px] font-normal uppercase tracking-[0.06em] text-[#1e1b16] sm:text-[28px]">
              Discover Styling Inspiration.
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 items-stretch border-y border-[#ece8e0] lg:grid-cols-2">
            {/* Left Studio Cutout Carousel */}
            <div className="flex flex-col items-center justify-center bg-white px-6 py-12 text-center sm:py-16">
              <button
                type="button"
                onClick={() => onSelectProduct(activeInspiration.product)}
                className="group flex flex-col items-center focus:outline-none"
              >
                <div className="flex h-[260px] w-full max-w-[280px] items-center justify-center bg-[#faf9f6] sm:h-[340px] sm:max-w-[320px]">
                  <img
                    src={activeInspiration.product.image}
                    alt={activeInspiration.product.name}
                    referrerPolicy="no-referrer"
                    className={`max-h-[88%] max-w-[88%] object-contain transition-transform duration-500 group-hover:scale-105 ${
                      activeInspiration.product.blendMultiply ? 'mix-blend-multiply' : ''
                    }`}
                  />
                </div>
                <p className="mt-5 text-[12px] font-medium text-[#1e1b16]">
                  {activeInspiration.product.name}
                </p>
                <p className="mt-1 text-[11.5px] text-[#8c6a2e] tabular-nums">
                  {formatPrice(activeInspiration.product.priceBhd, currency)}
                </p>
              </button>

              <div className="mt-6 flex items-center gap-2">
                {inspirationSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View styling look ${idx + 1}`}
                    onClick={() => setInspirationIdx(idx)}
                    className="flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        idx === inspirationIdx ? 'bg-[#1e1b16]' : 'bg-[#d0cac0]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Giant Editorial Close-Up */}
            <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#f4f2ee] lg:aspect-auto lg:min-h-[540px]">
              <img
                src={activeInspiration.editorial}
                alt={activeInspiration.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-opacity duration-500"
              />
            </div>
          </div>
        </section>

        {/* 8. Tabbed Product Carousel Row with Swatch Indicators & Progress Bar */}
        <section ref={catalogRef} className="mx-auto max-w-[1440px] scroll-mt-20 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div
            role="tablist"
            aria-label="Featured collections"
            className="no-scrollbar mb-7 flex items-center justify-start gap-6 overflow-x-auto pb-1 sm:justify-center sm:gap-8"
          >
            {SHOWCASE_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab.key);
                    if (productRailRef.current) productRailRef.current.scrollLeft = 0;
                    setRailProgress(0.32);
                  }}
                  className={`shrink-0 whitespace-nowrap border-b pb-1 text-[11.5px] font-medium transition-colors ${
                    isActive
                      ? 'border-[#1e1b16] text-[#1e1b16]'
                      : 'border-transparent text-[#5e574b] hover:text-[#1e1b16]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            ref={productRailRef}
            onScroll={handleRailScroll}
            className="no-scrollbar gaia-snap-pad -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:gap-5 sm:px-0"
          >
            {tabProducts.map((product) => {
              const swatches = SWATCH_COLORS[product.category] ?? ['#cb9f56', '#231f18'];
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="group flex w-[68%] shrink-0 snap-start flex-col text-left focus:outline-none sm:w-[44%] md:w-[31%] lg:w-[23.6%]"
                >
                  <div className="relative flex aspect-[3/3.65] w-full items-center justify-center overflow-hidden bg-[#f6f5f2] p-5">
                    {product.isNew && (
                      <span className="absolute left-2.5 top-2.5 bg-white px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#1e1b16]">
                        New
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`max-h-[90%] max-w-[90%] object-contain transition-transform duration-500 group-hover:scale-105 ${
                        product.blendMultiply ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </div>
                  <p className="mt-3 text-[9.5px] font-medium uppercase tracking-[0.08em] text-[#7a7368]">
                    {product.collection}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[12px] font-normal text-[#1e1b16]">
                    {product.name}
                  </p>
                  <p className="mt-1 text-[11.5px] font-medium text-[#1e1b16] tabular-nums">
                    {formatPrice(product.priceBhd, currency)}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
                    {swatches.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="h-2.5 w-2.5 border border-black/15"
                      />
                    ))}
                  </div>
                </button>
              );
            })}
            <div className="w-1 shrink-0 sm:hidden" aria-hidden="true" />
          </div>

          {/* Slim Bottom Track + Arrows */}
          <div className="mt-7 flex items-center gap-6">
            <div className="relative h-[1.5px] flex-1 overflow-hidden bg-[#e5e0d7]">
              <div
                style={{ width: `${Math.min(100, Math.max(26, railProgress * 100))}%` }}
                className="h-full bg-[#1e1b16] transition-[width] duration-300 ease-out"
              />
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => scrollProducts('prev')}
                aria-label="Scroll products left"
                className="flex h-10 w-10 items-center justify-center text-[#5e574b] hover:text-[#1e1b16] sm:h-9 sm:w-9"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollProducts('next')}
                aria-label="Scroll products right"
                className="flex h-10 w-10 items-center justify-center text-[#5e574b] hover:text-[#1e1b16] sm:h-9 sm:w-9"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </section>

        {/* 9. Full-Bleed Cool-Tone Editorial Banner (Exact VELOUR "RESORT & ROMANCE" Slot) */}
        <section className="relative h-[420px] w-full overflow-hidden bg-[#d8e0e6] sm:h-[520px] lg:h-[600px]">
          <img
            src="/assets/gaia/hd/headband-matte-blue.jpg"
            alt="Matte Crystal Blue Headband collection"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[center_20%]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/58 via-black/10 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-8 left-6 max-w-md text-white sm:bottom-12 sm:left-12">
            <p className="text-[11px] font-medium tracking-[0.06em] text-white/90">
              Crystal Embellished Collection
            </p>
            <h2 className="font-wt-display mt-1.5 text-[28px] uppercase leading-[1.08] tracking-[0.06em] sm:text-[38px]">
              Resort &amp; Radiance
            </h2>
            <button
              type="button"
              onClick={() => jumpToTab('Headbands')}
              className="gaia-link-underline mt-3 text-[11.5px] font-medium text-white"
            >
              Discover now
            </button>
          </div>
        </section>

        {/* 10. Reversed Asymmetric Split Showcase: "SOFT STRUCTURE. CLEAN SILHOUETTES." */}
        <section className="w-full pt-10 sm:pt-14">
          <div className="px-5 pb-8 text-center sm:pb-10">
            <p className="text-[11px] text-[#5e574b]">Signature craftsmanship, reimagined.</p>
            <h2 className="font-wt-display mt-2 text-[22px] font-normal uppercase tracking-[0.06em] text-[#1e1b16] sm:text-[28px]">
              Soft Structure. Clean Silhouettes.
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 items-stretch border-y border-[#ece8e0] lg:grid-cols-2">
            {/* Left Portrait Editorial */}
            <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#f4f2ee] lg:aspect-auto lg:min-h-[540px]">
              <img
                src={activeReverse.editorial}
                alt={activeReverse.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-opacity duration-500"
              />
            </div>

            {/* Right Studio Cutout Carousel */}
            <div className="flex flex-col items-center justify-center bg-white px-6 py-12 text-center sm:py-16">
              <button
                type="button"
                onClick={() => onSelectProduct(activeReverse.product)}
                className="group flex flex-col items-center focus:outline-none"
              >
                <div className="flex h-[260px] w-full max-w-[280px] items-center justify-center bg-[#faf9f6] sm:h-[340px] sm:max-w-[320px]">
                  <img
                    src={activeReverse.product.image}
                    alt={activeReverse.product.name}
                    referrerPolicy="no-referrer"
                    className={`max-h-[90%] max-w-[90%] object-contain transition-transform duration-500 group-hover:scale-105 ${
                      activeReverse.product.blendMultiply ? 'mix-blend-multiply' : ''
                    }`}
                  />
                </div>
                <p className="mt-5 text-[12px] font-medium text-[#1e1b16]">
                  {activeReverse.product.name}
                </p>
                <p className="mt-1 text-[11.5px] text-[#8c6a2e] tabular-nums">
                  {formatPrice(activeReverse.product.priceBhd, currency)}
                </p>
              </button>

              <div className="mt-6 flex items-center gap-2">
                {reverseSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View silhouette ${idx + 1}`}
                    onClick={() => setReverseIdx(idx)}
                    className="flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        idx === reverseIdx ? 'bg-[#1e1b16]' : 'bg-[#d0cac0]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 11. Editorial Story Manifesto (Sticky) + 3 Scrolling Images Gliding Over Text */}
        <section className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          {/* Pinned Background Text Layer */}
          <div className="sticky top-[60px] z-0 flex min-h-[calc(100svh-60px)] flex-col justify-center py-14 sm:top-[68px] sm:min-h-[calc(100svh-68px)] sm:py-20">
            <Reveal className="max-w-[920px]">
              <p className="text-[11px] font-medium text-[#5e574b]">Our Story</p>
              <h2 className="font-wt-display mt-3 text-[26px] font-normal uppercase leading-[1.2] tracking-[0.03em] text-[#1e1b16] sm:text-[36px] lg:text-[46px]">
                An understated collection of contemporary pieces where exceptional materials meet
                timeless design.
              </h2>
              <button
                type="button"
                onClick={() => onOpenInfo('about')}
                className="gaia-btn mt-6 h-[38px] bg-[#1e1b16] px-7 text-[10.5px] font-medium uppercase tracking-[0.14em] text-white hover:bg-[#383126]"
              >
                Discover
              </button>
            </Reveal>

            <div className="mt-12 flex justify-center sm:mt-16">
              <button
                type="button"
                onClick={() => galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                aria-label="Scroll to gallery"
                className="flex h-10 w-10 items-center justify-center text-[#5e574b] transition-colors hover:text-[#1e1b16]"
              >
                <ChevronDown className="h-5 w-5" strokeWidth={1.3} />
              </button>
            </div>
          </div>

          {/* Foreground Staggered Gallery Images (Scroll Upward Over Pinned Text) */}
          <div
            ref={galleryRef}
            className="pointer-events-none relative z-10 -mt-[14vh] flex flex-col gap-[24vh] pb-[28vh] sm:-mt-[18vh] sm:gap-[30vh] sm:pb-[34vh]"
          >
            <div className="pointer-events-auto w-[68%] self-start sm:w-[310px] lg:w-[350px]">
              <button
                type="button"
                onClick={() => onSelectProduct(byId.get('luggage-gold') ?? hdProducts[0])}
                className="group block w-full overflow-hidden bg-[#f4f2ee] shadow-[0_14px_40px_rgba(30,27,22,0.08)]"
              >
                <img
                  src="/assets/gaia/hd/luggage-gold.jpg"
                  alt="Metallic Gold Suitcase"
                  referrerPolicy="no-referrer"
                  className="aspect-[3/3.6] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </button>
            </div>

            <div className="pointer-events-auto w-[68%] self-end sm:w-[310px] lg:w-[350px]">
              <button
                type="button"
                onClick={() => onSelectProduct(byId.get('luggage-pink') ?? hdProducts[0])}
                className="group block w-full overflow-hidden bg-[#f4f2ee] shadow-[0_14px_40px_rgba(30,27,22,0.08)]"
              >
                <img
                  src="/assets/gaia/hd/luggage-pink.jpg"
                  alt="Metallic Pink Suitcase"
                  referrerPolicy="no-referrer"
                  className="aspect-[3/3.6] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </button>
            </div>

            <div className="pointer-events-auto w-[68%] self-start sm:w-[310px] lg:w-[350px]">
              <button
                type="button"
                onClick={() => onSelectProduct(byId.get('luggage-silver') ?? hdProducts[0])}
                className="group block w-full overflow-hidden bg-[#f4f2ee] shadow-[0_14px_40px_rgba(30,27,22,0.08)]"
              >
                <img
                  src="/assets/aistudio/luggage-silver_3788d457.jpg"
                  alt="Metallic Silver Suitcase"
                  referrerPolicy="no-referrer"
                  className="aspect-[3/3.6] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </button>
            </div>
          </div>
        </section>

        {/* 12. Full-Bleed Shoppable Campaign Banner with Floating Product Chips */}
        <section className="relative h-[420px] w-full overflow-hidden bg-[#1e1610] sm:h-[520px] lg:h-[600px]">
          <img
            src="/assets/gaia/hd/editorial-oro-parfum.jpg"
            alt="Oro Eau de Parfum campaign"
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover object-center transition-transform duration-[4000ms] ease-out ${
              campaignPaused ? 'scale-100' : 'scale-[1.04]'
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/48 via-transparent to-black/15"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={() => setCampaignPaused((p) => !p)}
            aria-label={campaignPaused ? 'Resume motion' : 'Pause motion'}
            className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#1e1b16] backdrop-blur-sm transition-colors hover:bg-white"
          >
            {campaignPaused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5 fill-current" />}
          </button>

          {/* Bottom-Right Floating Shoppable Cards (Exact VELOUR Signature) */}
          <div className="no-scrollbar gaia-snap-pad absolute bottom-4 left-4 right-4 flex snap-x snap-mandatory gap-3 overflow-x-auto sm:bottom-6 sm:left-auto sm:right-6">
            {[oroProduct, edenProduct].map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => onSelectProduct(prod)}
                className="flex min-w-[205px] max-w-[calc(100vw-48px)] shrink-0 snap-start items-center gap-3 bg-white/95 p-2 text-left shadow-lg backdrop-blur-sm transition-colors hover:bg-white sm:max-w-none"
              >
                <img
                  src={prod.image}
                  alt={prod.name}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-medium uppercase tracking-[0.06em] text-[#5e574b]">
                    Perfume
                  </p>
                  <p className="truncate text-[11.5px] font-medium text-[#1e1b16]">{prod.name}</p>
                  <p className="text-[10.5px] font-medium text-[#8c6a2e] tabular-nums">
                    {formatPrice(prod.priceBhd, currency)}
                  </p>
                </div>
                <ShoppingBag className="mr-1 h-4 w-4 shrink-0 text-[#1e1b16]" strokeWidth={1.4} />
              </button>
            ))}
          </div>
        </section>

        {/* 13. Full-Bleed Edge-to-Edge Social / Reels Coverflow Strip (Zero Side Spacing) */}
        <section className="w-full overflow-x-clip py-12 md:py-16">
          <h2 className="font-sans mb-6 px-4 text-center text-[16px] font-normal uppercase tracking-[0.12em] text-[#1e1b16] sm:mb-7 sm:text-[18px]">
            Style Highlights
          </h2>

          <div className="relative w-full overflow-x-clip">
            {/* Arrow & Card Track Wrapper (keeps arrows vertically centered on the photos) */}
            <div className="relative w-full">
              {/* Floating Left / Right White Square Arrow Controls */}
              <button
                type="button"
                onClick={() =>
                  setSocialIdx((prev) => (prev - 1 + socialSlides.length) % socialSlides.length)
                }
                aria-label="Previous style highlight"
                className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-white text-[#1e1b16] shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#f4f2ee] sm:left-5 md:h-10 md:w-10"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() => setSocialIdx((prev) => (prev + 1) % socialSlides.length)}
                aria-label="Next style highlight"
                className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-white text-[#1e1b16] shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#f4f2ee] sm:right-5 md:h-10 md:w-10"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </button>

              {/* Full-Bleed 5-Slot Grid Bleeding Past Both Viewport Edges (Zero Side Gaps) */}
              <div className="ml-[-46%] grid w-[192%] grid-cols-5 items-center gap-3 sm:ml-[-22%] sm:w-[144%] sm:gap-4 md:ml-[-6%] md:w-[112%] md:gap-4 lg:gap-5">
                {[-2, -1, 0, 1, 2].map((offset) => {
                  const slideIndex = (socialIdx + offset + socialSlides.length) % socialSlides.length;
                  const slide = socialSlides[slideIndex];
                  const isCenter = offset === 0;
                  const isOuter = Math.abs(offset) === 2;

                  return (
                    <div key={`${offset}-${slide.label}`} className="w-full min-w-0">
                      <div
                        className={`group relative block w-full overflow-hidden bg-[#f4f2ee] ${
                          isCenter ? 'aspect-[3/4.65] md:aspect-[3/4.8]' : 'aspect-[3/3.75] md:aspect-[3/3.85]'
                        } ${isOuter ? 'brightness-[0.98]' : ''}`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isCenter) onSelectProduct(slide.product);
                            else setSocialIdx(slideIndex);
                          }}
                          aria-label={isCenter ? `View ${slide.product.name}` : `Focus ${slide.label}`}
                          className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8c6a2e]"
                        >
                          <img
                            src={slide.image}
                            alt={slide.label}
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out ${
                              isCenter && !socialPaused
                                ? 'scale-[1.03] group-hover:scale-[1.05]'
                                : 'group-hover:scale-[1.03]'
                            }`}
                          />
                        </button>

                        {isCenter && (
                          <>
                            {/* Top-Left Pause / Play Control */}
                            <button
                              type="button"
                              onClick={() => setSocialPaused((p) => !p)}
                              aria-label={socialPaused ? 'Play highlight' : 'Pause highlight'}
                              className="absolute left-2.5 top-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-[2px] bg-black/45 text-white backdrop-blur-[2px] transition-colors hover:bg-black/70 sm:left-3 sm:top-3 sm:h-8 sm:w-8"
                            >
                              {socialPaused ? (
                                <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-3 sm:w-3" />
                              ) : (
                                <Pause className="h-3.5 w-3.5 fill-current sm:h-3 sm:w-3" />
                              )}
                            </button>

                            {/* Bottom-Right Mute / Unmute Control */}
                            <button
                              type="button"
                              onClick={() => setSocialMuted((m) => !m)}
                              aria-label={socialMuted ? 'Unmute highlight' : 'Mute highlight'}
                              className="absolute bottom-2.5 right-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-[2px] bg-black/45 text-white backdrop-blur-[2px] transition-colors hover:bg-black/70 sm:bottom-3 sm:right-3 sm:h-8 sm:w-8"
                            >
                              {socialMuted ? (
                                <VolumeX className="h-4 w-4 sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
                              ) : (
                                <Volume2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Product Card Directly Under Center Column (Readable on Mobile, Exact Match on Desktop) */}
            <div className="mt-3.5 px-4 sm:mt-4 md:ml-[-6%] md:grid md:w-[112%] md:grid-cols-5 md:gap-4 md:px-0 lg:gap-5">
              <div className="mx-auto w-full max-w-[300px] min-w-0 md:col-start-3 md:max-w-none">
                <button
                  type="button"
                  onClick={() => onSelectProduct(activeSocial.product)}
                  className="flex w-full items-center gap-3 border border-[#e5e2dc] bg-white p-2 text-left transition-colors hover:border-[#cb9f56] sm:p-2.5"
                >
                  <div className="flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden bg-[#f7f6f3] sm:h-14 sm:w-11">
                    <img
                      src={activeSocial.product.image}
                      alt={activeSocial.product.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[8.5px] font-medium uppercase tracking-[0.06em] text-[#7a7368]">
                      {activeSocial.product.collection}
                    </p>
                    <p className="mt-0.5 truncate text-[11.5px] font-normal text-[#1e1b16] sm:text-[12px]">
                      {activeSocial.product.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#1e1b16] tabular-nums sm:text-[11.5px]">
                      {formatPrice(activeSocial.product.priceBhd, currency)}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#f4f3f0] text-[#1e1b16] transition-colors hover:bg-[#e8e5de]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-1.5">
            {socialSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Select highlight ${idx + 1}`}
                onClick={() => setSocialIdx(idx)}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    idx === socialIdx ? 'bg-[#1e1b16]' : 'bg-[#d0cac0]'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 14. Auto-Scrolling Signature Collection Wordmark Logos */}
        <section
          aria-label="Signature collections"
          className="w-full overflow-x-clip border-y border-[#f0ece4] py-7 sm:py-8"
        >
          <div className="gaia-marquee-wrap w-full overflow-hidden">
            <div
              className="gaia-marquee-track items-center"
              style={{ animationDuration: '32s' }}
            >
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1 ? true : undefined}
                  className="flex shrink-0 items-center"
                >
                  {HOUSE_MARKS.map((mark) => (
                    <button
                      key={`${dupIndex}-${mark.id}`}
                      type="button"
                      tabIndex={dupIndex === 1 ? -1 : undefined}
                      onClick={() => jumpToTab(mark.tab)}
                      className="mr-14 flex shrink-0 items-center justify-center whitespace-nowrap text-[#1e1b16] transition-colors hover:text-[#8c6a2e] sm:mr-20 lg:mr-24"
                    >
                      <HouseLineMark id={mark.id} />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 15. 3-Column Editorial Journal Row */}
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 md:py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-5">
            {JOURNAL_CARDS.map((post) => (
              <button
                key={post.title}
                type="button"
                onClick={() => jumpToTab(post.tab)}
                className="group flex flex-col text-center focus:outline-none"
              >
                <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#f4f2ee]">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035] ${post.objectPos}`}
                  />
                </div>
                <div className="px-4 pt-5">
                  <h3 className="font-wt-display text-[12px] uppercase tracking-[0.12em] text-[#1e1b16]">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5e574b]">
                    {post.excerpt}
                  </p>
                  <span className="gaia-link-underline mt-2.5 inline-block text-[10.5px] font-medium text-[#1e1b16]">
                    Read More
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 16. Editorial Quote Carousel (Exact VELOUR Press Band) */}
        <section className="mx-auto max-w-[780px] px-6 py-12 text-center sm:py-16">
          <p className="font-wt-serif text-[26px] font-medium tracking-[0.18em] text-[#1e1b16] sm:text-[32px]">
            {PRESS_QUOTES[quoteIdx].mark}
          </p>
          <p className="mt-4 text-[14px] leading-relaxed text-[#4f473c] sm:text-[15px]">
            {PRESS_QUOTES[quoteIdx].quote}
          </p>
          <div className="mt-5 flex items-center justify-center gap-2">
            {PRESS_QUOTES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View quote ${idx + 1}`}
                onClick={() => setQuoteIdx(idx)}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    idx === quoteIdx ? 'bg-[#1e1b16]' : 'bg-[#d0cac0]'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 17. @GAIALUXURY Community Auto-Scrolling Square Strip */}
        <section className="w-full overflow-x-clip py-10 text-center">
          <p className="font-wt-display mb-6 text-[11px] uppercase tracking-[0.18em] text-[#1e1b16]">
            @gaialuxury
          </p>
          <div className="gaia-marquee-wrap w-full overflow-hidden">
            <div className="gaia-marquee-track">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1 ? true : undefined}
                  className="flex shrink-0"
                >
                  {COMMUNITY_PHOTOS.map((item) => (
                    <button
                      key={`${dupIndex}-${item.id}`}
                      type="button"
                      tabIndex={dupIndex === 1 ? -1 : undefined}
                      onClick={() => onSelectProduct(byId.get(item.id) ?? hdProducts[0])}
                      className="group mr-2 aspect-square w-[46vw] shrink-0 overflow-hidden bg-[#f4f2ee] sm:w-[24.5vw] lg:w-[16.4vw]"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          item.top ? 'object-top' : 'object-center'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <a
            href="https://www.gaialuxury.com/"
            target="_blank"
            rel="noreferrer"
            className="gaia-link-underline mt-5 inline-block text-[11px] font-medium text-[#1e1b16]"
          >
            Follow Us
          </a>
        </section>

        {/* 18. 4-Column Trust Icon Row */}
        <section className="border-t border-[#f0ece4] py-10 sm:py-12">
          <div className="mx-auto grid max-w-[1160px] grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
            {[
              { icon: CreditCard, title: 'Payment', sub: 'Visa, MasterCard & BENEFIT' },
              { icon: Globe, title: 'Delivery', sub: 'Shipping across GCC & globally' },
              { icon: Gem, title: 'Crafted in Bahrain', sub: 'Original contemporary luxury' },
              { icon: Headphones, title: 'Concierge', sub: 'Direct WhatsApp & email care' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col items-center gap-2">
                  <Icon className="h-5 w-5 text-[#3a342b]" strokeWidth={1.25} />
                  <p className="font-wt-display text-[10.5px] uppercase tracking-[0.14em] text-[#1e1b16]">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#7a7368]">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 19. Full-Bleed Boutique Newsletter Overlay Banner */}
        <section className="relative flex min-h-[300px] w-full items-center justify-center overflow-hidden bg-[#efe8dc] px-4 py-16 sm:min-h-[340px]">
          <img
            src="/assets/gaia/hd/editorial-comfy-loafers.jpg"
            alt="GAIA Luxury boutique showcase"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/18" aria-hidden="true" />

          <div className="relative z-10 w-full max-w-[440px] bg-white/92 px-6 py-7 text-center shadow-lg backdrop-blur-sm sm:px-8 sm:py-8">
            <h2 className="font-wt-display text-[14px] uppercase tracking-[0.14em] text-[#1e1b16]">
              Subscribe to Our Emails
            </h2>
            <p className="mt-1.5 text-[11.5px] text-[#5e574b]">
              Be the first to know about new collections and exclusive previews.
            </p>
            {subscribed ? (
              <p className="mt-4 text-[12px] font-medium text-[#8c6a2e]">
                Thank you for subscribing to GAIA Luxury.
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  aria-label="Email address"
                  className="h-10 min-w-0 flex-1 border border-[#d6d1c7] bg-white px-3 text-[16px] text-[#1e1b16] placeholder:text-[#857d70] focus:border-[#1e1b16] focus:outline-none sm:text-[12.5px]"
                />
                <button
                  type="submit"
                  className="h-10 shrink-0 bg-[#1e1b16] px-6 text-[11.5px] font-medium text-white transition-colors hover:bg-[#383126]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* 20. Clean Minimal White Footer + Giant Monumental Black Wordmark */}
      <footer className="bg-white text-[#1e1b16]">
        <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-12 md:pt-16 lg:px-10">
          <div className="flex flex-col md:grid md:grid-cols-4 md:gap-10">
            <FooterAccordion
              title="Products"
              headingClassName="font-wt-display text-[11px] uppercase tracking-[0.14em] text-[#1e1b16]"
              bodyClassName="mt-0 md:mt-4"
              borderClassName="border-b border-[#ece7de]"
              iconClassName="text-[#1e1b16]"
            >
              <ul className="space-y-1 text-[12px] text-[#5e574b] md:space-y-2 md:text-[11.5px]">
                {[
                  ['Shoes & Bags', 'Bags'],
                  ['Notebooks', 'Notebooks'],
                  ['Travel Luggage', 'Travel Luggage'],
                  ['Perfumes & Scarves', 'Perfumes & Scarves'],
                  ['Headbands', 'Headbands'],
                ].map(([label, tab]) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => jumpToTab(tab as ProductCategory)}
                      className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Service"
              headingClassName="font-wt-display text-[11px] uppercase tracking-[0.14em] text-[#1e1b16]"
              bodyClassName="mt-0 md:mt-4"
              borderClassName="border-b border-[#ece7de]"
              iconClassName="text-[#1e1b16]"
            >
              <ul className="space-y-1 text-[12px] text-[#5e574b] md:space-y-2 md:text-[11.5px]">
                <li>
                  <button type="button" onClick={() => onOpenInfo('contact')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto">
                    Contact Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('account')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto">
                    My Account
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('shipping')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto">
                    Shipping &amp; Currencies
                  </button>
                </li>
                <li>
                  <a href={CONTACT_INFO.phoneHref} className="flex min-h-[38px] items-center tabular-nums hover:text-[#1e1b16] md:inline-block md:min-h-0">
                    {CONTACT_INFO.phone}
                  </a>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="Information"
              headingClassName="font-wt-display text-[11px] uppercase tracking-[0.14em] text-[#1e1b16]"
              bodyClassName="mt-0 md:mt-4"
              borderClassName="border-b border-[#ece7de]"
              iconClassName="text-[#1e1b16]"
            >
              <ul className="space-y-1 text-[12px] text-[#5e574b] md:space-y-2 md:text-[11.5px]">
                <li>
                  <button type="button" onClick={() => onOpenInfo('about')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto">
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('location')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto">
                    Location
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('terms')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto">
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenInfo('privacy')} className="flex min-h-[38px] w-full items-center text-left hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto">
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="About Us"
              headingClassName="font-wt-display text-[11px] uppercase tracking-[0.14em] text-[#1e1b16]"
              bodyClassName="mt-0 md:mt-4"
              borderClassName="border-b border-[#ece7de]"
              iconClassName="text-[#1e1b16]"
            >
              <p className="text-[11.5px] leading-relaxed text-[#5e574b]">
                Originating in the Kingdom of Bahrain, GAIA Luxury creates contemporary
                architectural handbags, shoes, travel luggage, notebooks, perfumes, silk scarves,
                and crystal-embellished headbands.
              </p>
            </FooterAccordion>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#f0ece4] pt-6 text-center sm:flex-row sm:items-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#5e574b] sm:justify-start">
              <button
                type="button"
                onClick={onLanguageToggle}
                className="font-medium text-[#1e1b16] hover:text-[#8c6a2e]"
              >
                {language === 'en' ? 'EN / العربية' : 'العربية / EN'}
              </button>
              <a
                href="https://www.gaialuxury.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-[#1e1b16] hover:text-[#8c6a2e]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <span>© 2026 Gaia Luxury</span>
              <span className="inline-flex items-center gap-1.5">
                Powered By
                <img
                  src="/assets/gaia/fabric-logo.png"
                  alt="FABRIC"
                  className="h-5 w-5 object-contain"
                />
              </span>
            </div>

            <PaymentLogos align="end" />
          </div>
        </div>

        {/* Monumental Edge-to-Edge Cropped Display Serif Wordmark (Exact VELOUR Footer Finale) */}
        <div
          aria-hidden="true"
          className="gaia-bottom-bar-safe overflow-hidden px-2 pt-2 sm:pt-4"
        >
          <p className="font-wt-serif select-none whitespace-nowrap pl-[0.14em] text-center text-[25vw] font-normal uppercase leading-[0.76] tracking-[0.14em] text-[#141311] sm:text-[21vw] lg:text-[18.5vw]">
            GAIA
          </p>
        </div>
      </footer>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/45 animate-gaia-fade lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="flex h-full w-[86%] max-w-[340px] flex-col bg-white shadow-2xl animate-gaia-drawer-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-[56px] items-center justify-between border-b border-[#e5e0d7] px-5">
              <img src="/assets/gaia/gaia-logo.png" alt="GAIA" className="h-8 w-auto object-contain" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center text-[#1e1b16]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-[#f0ece4]">
                {[
                  ['Best Sellers', 'All'],
                  ['Shoes & Bags', 'Bags'],
                  ['Notebooks', 'Notebooks'],
                  ['Travel Luggage', 'Travel Luggage'],
                  ['Perfumes & Scarves', 'Perfumes & Scarves'],
                  ['Headbands', 'Headbands'],
                ].map(([label, tab]) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => jumpToTab(tab as ProductCategory)}
                      className="flex min-h-[48px] w-full items-center justify-between text-left text-[13.5px] font-medium text-[#1e1b16]"
                    >
                      <span>{label}</span>
                      <ChevronRight className="h-4 w-4 text-[#8c6a2e]" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-3 border-t border-[#e5e0d7] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {(['BHD', 'AED', 'SAR', 'USD', 'EUR'] as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onCurrencyChange(code)}
                      className={`px-2.5 py-1.5 text-[11px] font-medium tabular-nums ${
                        currency === code ? 'bg-[#1e1b16] text-white' : 'border border-[#d6d1c7] text-[#3a342b]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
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
                  className="flex h-11 w-full items-center justify-center bg-[#1e1b16] text-[11.5px] font-medium uppercase tracking-[0.12em] text-white"
                >
                  Contact Concierge
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
