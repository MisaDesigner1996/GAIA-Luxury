import { useEffect, useState } from 'react';
import { X, Plus, Minus, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, CurrencyCode, formatPrice, Product } from '../data/gaiaData';
import { lockBodyScroll } from '../utils/scrollLock';

interface ProductModalProps {
  product: Product | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, currency, onClose, onAddToBag }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    if (!product) return;
    return lockBodyScroll();
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, quantity);
    setQuantity(1);
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `Hello GAIA Luxury, I would like to inquire about ${product.name} (${formatPrice(product.priceBhd, currency)}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 animate-gaia-fade sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden bg-white shadow-2xl animate-gaia-modal sm:max-h-[90dvh] md:block"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1e1b16] shadow-md transition-colors hover:bg-[#f4ece0] sm:right-4 sm:top-4 sm:h-9 sm:w-9 sm:rounded-none sm:shadow-sm"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>

        <div className="grid max-h-[92dvh] w-full grid-cols-1 overflow-y-auto overscroll-contain sm:max-h-[90dvh] md:grid-cols-2 md:overflow-hidden">
          <div className="flex aspect-[4/3] max-h-[42dvh] w-full items-center justify-center bg-[#f7f6f3] p-5 sm:aspect-square sm:max-h-none sm:p-8">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className={`max-h-full max-w-full object-contain ${
                product.blendMultiply ? 'mix-blend-multiply' : ''
              }`}
            />
          </div>

          <div className="flex flex-col justify-between p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 md:p-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#8c6a2e] uppercase sm:text-xs">
              {product.collection}
            </p>
            <h3
              id="product-modal-title"
              className="mt-1.5 font-serif text-2xl font-normal leading-tight text-[#1e1b16] sm:mt-2 sm:text-3xl"
            >
              {product.name}
            </h3>
            <p className="mt-2.5 text-base font-medium text-[#1e1b16] tabular-nums sm:mt-3 sm:text-lg">
              {formatPrice(product.priceBhd, currency)}
            </p>
            <div className="my-4 h-px w-full bg-[#e6e2da] sm:my-5" />
            <p className="text-[13.5px] leading-relaxed text-[#5e574b] sm:text-sm">
              {product.description}
            </p>
            <p className="mt-3 text-xs text-[#5e574b]">
              Category: {product.category}
              {product.isNew ? ' · New Arrival' : ''}
            </p>
          </div>

          <div className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-11 shrink-0 items-center border border-[#d6d0c4]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-[#1e1b16] hover:bg-[#f7f6f3]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-[#1e1b16] hover:bg-[#f7f6f3]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="h-11 flex-1 whitespace-nowrap bg-[#231f18] px-4 text-[11px] font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#383126] sm:px-6 sm:text-xs sm:tracking-[0.14em]"
              >
                Add to Bag
              </button>
            </div>

            <a
              href={`${CONTACT_INFO.whatsappHref}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-full items-center justify-center gap-2 border border-[#231f18] text-[11px] font-medium tracking-[0.12em] text-[#231f18] uppercase transition-colors hover:bg-[#f4ece0] sm:text-xs sm:tracking-[0.14em]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Inquire via WhatsApp
            </a>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
