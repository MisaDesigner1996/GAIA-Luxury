import { useEffect, useState } from 'react';
import { LayoutGrid, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, CurrencyCode, Product } from './data/gaiaData';
import {
  HOMEPAGE_OPTIONS,
  HomepageOptionId,
  isHomepageOptionId,
} from './data/homepageOptions';
import { ProductModal } from './components/ProductModal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { InfoModal, InfoModalType } from './components/InfoModal';
import { OptionOneWonder } from './components/OptionOneWonder';
import { OptionTwoCharlesKeith } from './components/OptionTwoCharlesKeith';
import { OptionThreePaulFredrick } from './components/OptionThreePaulFredrick';
import { OptionFourJashanmal } from './components/OptionFourJashanmal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ImageMotionPolish } from './components/ImageMotionPolish';
import { PresentationCover } from './components/PresentationCover';

type PreviewMode = 'desktop' | 'mobile' | 'capture' | null;

function readUrlState(): { view: HomepageOptionId | null; preview: PreviewMode } {
  if (typeof window === 'undefined') return { view: null, preview: null };
  const params = new URLSearchParams(window.location.search);
  const rawView = params.get('view');
  const rawPreview = params.get('preview');
  const view = isHomepageOptionId(rawView) ? rawView : null;
  const preview: PreviewMode =
    rawPreview === 'desktop' || rawPreview === 'mobile' || rawPreview === 'capture'
      ? rawPreview
      : null;
  return { view, preview };
}

export default function App() {
  const [urlState, setUrlState] = useState(readUrlState);
  const [currency, setCurrency] = useState<CurrencyCode>('BHD');
  const [language, setLanguage] = useState<'en' | 'ar'>('en');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const activeOption = urlState.view;
  const previewMode = urlState.preview;
  const isIframePreview = previewMode === 'desktop' || previewMode === 'mobile';
  const isCaptureMode = previewMode === 'capture';

  useEffect(() => {
    const html = document.documentElement;
    if (isIframePreview) {
      html.classList.add('gaia-preview-mode');
    } else {
      html.classList.remove('gaia-preview-mode');
    }
    return () => {
      html.classList.remove('gaia-preview-mode');
    };
  }, [isIframePreview]);

  useEffect(() => {
    const handlePopState = () => {
      setUrlState(readUrlState());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToView = (nextView: HomepageOptionId | null) => {
    const url = new URL(window.location.href);
    url.searchParams.delete('preview');
    if (nextView) {
      url.searchParams.set('view', nextView);
    } else {
      url.searchParams.delete('view');
    }
    const nextSearch = url.searchParams.toString();
    const nextUrl = `${url.pathname}${nextSearch ? `?${nextSearch}` : ''}${url.hash}`;
    window.history.pushState({}, '', nextUrl);
    setUrlState({ view: nextView, preview: null });
    setSelectedProduct(null);
    setBagOpen(false);
    setInfoModal(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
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

  const renderOption = (optionId: HomepageOptionId, staticMode: boolean) => {
    const sharedProps = {
      currency,
      onCurrencyChange: setCurrency,
      language,
      onLanguageToggle: () => setLanguage((l) => (l === 'en' ? 'ar' : 'en')),
      bagCount,
      onOpenBag: () => setBagOpen(true),
      onOpenInfo: setInfoModal,
      onSelectProduct: setSelectedProduct,
    };

    if (optionId === 'option4') {
      return <OptionFourJashanmal {...sharedProps} pauseAutoPlay={staticMode} />;
    }
    if (optionId === 'option3') {
      return <OptionThreePaulFredrick {...sharedProps} pauseAutoPlay={staticMode} />;
    }
    if (optionId === 'option1') {
      return <OptionOneWonder {...sharedProps} staticCapture={staticMode} />;
    }
    return <OptionTwoCharlesKeith {...sharedProps} />;
  };

  // Isolated Capture Mode (Full-Height 1440px Off-Screen Stage)
  if (isCaptureMode && activeOption) {
    return (
      <div id="gaia-capture-root" className="gaia-capture-mode">
        {renderOption(activeOption, true)}
      </div>
    );
  }

  // Isolated Device Preview Iframe Mode (True 1440×900 Desktop or 390×844 Mobile)
  if (isIframePreview && activeOption) {
    return <div className="bg-white">{renderOption(activeOption, true)}</div>;
  }

  // Minimal Headerless Presentation Cover Page (Default Entry View)
  if (!activeOption) {
    return <PresentationCover onOpenOption={(id) => navigateToView(id)} />;
  }

  // Live Interactive Option View
  return (
    <>
      <ScrollProgressBar />
      <ImageMotionPolish activeOption={activeOption} />
      <div key={activeOption} className="animate-gaia-option">
        {renderOption(activeOption, false)}
      </div>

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

      {/* Discreet Design Option Switcher with All Options Return Button */}
      <div
        role="group"
        aria-label="Switch homepage design option"
        className="no-scrollbar gaia-float-bottom fixed left-3.5 z-40 inline-flex max-w-[calc(100vw-76px)] items-center overflow-x-auto border border-[#d6d1c7] bg-white/95 p-1 shadow-md backdrop-blur-sm sm:left-4 sm:max-w-none"
      >
        <button
          type="button"
          onClick={() => navigateToView(null)}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 text-[10px] font-medium tracking-[0.05em] text-[#231f18] uppercase transition-colors hover:bg-[#f2efe9] sm:px-3 sm:text-[11px] sm:tracking-[0.06em]"
        >
          <LayoutGrid className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={1.8} />
          <span className="sm:hidden">All</span>
          <span className="hidden sm:inline">All Options</span>
        </button>

        <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-[#ded8ce]" />

        {HOMEPAGE_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => navigateToView(opt.id)}
            className={`shrink-0 whitespace-nowrap px-2.5 py-1.5 text-[10px] font-medium tracking-[0.05em] uppercase transition-all duration-200 sm:px-3 sm:text-[11px] sm:tracking-[0.06em] ${
              activeOption === opt.id
                ? 'bg-[#231f18] text-white'
                : 'text-[#5e574b] hover:text-[#1e1b16]'
            }`}
          >
            <span className="sm:hidden">{opt.shortLabel}</span>
            <span className="hidden sm:inline">{opt.label}</span>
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
