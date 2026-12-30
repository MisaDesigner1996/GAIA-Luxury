import { useEffect } from 'react';
import { X, Plus, Minus, Trash2, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, CurrencyCode, formatPrice, Product } from '../data/gaiaData';
import { lockBodyScroll } from '../utils/scrollLock';

export interface BagItem {
  product: Product;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

export function BagDrawer({
  isOpen,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemove,
}: BagDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    return lockBodyScroll();
  }, [isOpen]);

  if (!isOpen) return null;

  const subtotalBhd = items.reduce((sum, item) => sum + item.product.priceBhd * item.quantity, 0);

  const summaryMessage = encodeURIComponent(
    items.length
      ? `Hello GAIA Luxury, I would like to place an order:\n${items
          .map(
            (i) =>
              `- ${i.quantity}x ${i.product.name} (${formatPrice(
                i.product.priceBhd * i.quantity,
                currency
              )})`
          )
          .join('\n')}\nTotal: ${formatPrice(subtotalBhd, currency)}`
      : 'Hello GAIA Luxury, I have a question about your collection.'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 animate-gaia-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-full flex-col bg-white shadow-2xl animate-gaia-drawer sm:max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e6e2da] px-4 py-4 sm:px-6 sm:py-5">
          <h2 className="font-serif text-xl font-normal text-[#1e1b16] sm:text-2xl">
            Shopping Bag ({items.reduce((acc, i) => acc + i.quantity, 0)})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center text-[#1e1b16] hover:bg-[#f7f6f3]"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-2xl text-[#1e1b16]">Your bag is empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#5e574b]">
                Explore Pocketino handbags, metallic carry-on suitcases, fine perfumes, silk
                scarves, and crystal headbands.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 bg-[#231f18] px-7 py-3 text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[#383126]"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#e6e2da]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3.5 py-4 first:pt-0 sm:gap-4 sm:py-5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#f7f6f3] p-1.5 sm:h-24 sm:w-24 sm:p-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`max-h-full max-w-full object-contain ${
                        product.blendMultiply ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10.5px] font-medium tracking-[0.1em] text-[#8c6a2e] uppercase sm:text-[11px]">
                          {product.collection}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[13.5px] font-medium leading-snug text-[#1e1b16] sm:text-sm">
                          {product.name}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center text-[#5e574b] hover:text-[#1e1b16]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex h-9 items-center border border-[#d6d0c4] sm:h-8">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-full w-9 items-center justify-center hover:bg-[#f7f6f3] sm:w-8"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-full w-9 items-center justify-center hover:bg-[#f7f6f3] sm:w-8"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="shrink-0 text-sm font-medium text-[#1e1b16] tabular-nums">
                        {formatPrice(product.priceBhd * quantity, currency)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#e6e2da] bg-[#faf9f6] px-4 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5e574b]">Estimated Subtotal</span>
              <span className="text-base font-semibold text-[#1e1b16] tabular-nums">
                {formatPrice(subtotalBhd, currency)}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#5e574b]">
              Regional delivery across Bahrain &amp; GCC available via concierge.
            </p>
            <a
              href={`${CONTACT_INFO.whatsappHref}?text=${summaryMessage}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 bg-[#231f18] text-[11px] font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#383126] sm:text-xs sm:tracking-[0.14em]"
            >
              <MessageCircle className="h-4 w-4" />
              Complete Order via Concierge
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
