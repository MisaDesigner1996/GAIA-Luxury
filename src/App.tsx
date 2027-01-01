import { useState } from 'react';
import { Download, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, CurrencyCode, Product } from './data/gaiaData';
import { ProductModal } from './components/ProductModal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { InfoModal, InfoModalType } from './components/InfoModal';
import { OptionOneWonder } from './components/OptionOneWonder';
import { OptionTwoCharlesKeith } from './components/OptionTwoCharlesKeith';
import { OptionThreePaulFredrick } from './components/OptionThreePaulFredrick';
import { OptionFourJashanmal } from './components/OptionFourJashanmal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ImageMotionPolish } from './components/ImageMotionPolish';
import { ExportJpgModal } from './components/ExportJpgModal';

export default function App() {
  const [activeOption, setActiveOption] = useState<'option1' | 'option2' | 'option3' | 'option4'>('option1');
  const [currency, setCurrency] = useState<CurrencyCode>('BHD');
  const [language, setLanguage] = useState<'en' | 'ar'>('en');

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);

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
          <OptionThreePaulFredrick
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
      ) : activeOption === 'option1' ? (
        <div key="opt1" className="animate-gaia-option">
          <OptionOneWonder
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
        <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-[#ded8ce]" />
        <button
          type="button"
          onClick={() => setExportModalOpen(true)}
          aria-label="Download homepage JPG exports"
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-1.5 text-[10px] font-medium tracking-[0.05em] text-[#5e574b] uppercase transition-colors hover:bg-[#f2efe9] hover:text-[#1e1b16] sm:gap-1.5 sm:px-2.5 sm:text-[11px] sm:tracking-[0.06em]"
        >
          <Download className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={1.8} />
          JPG
        </button>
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
      <ExportJpgModal isOpen={exportModalOpen} onClose={() => setExportModalOpen(false)} />
    </>
  );
}
