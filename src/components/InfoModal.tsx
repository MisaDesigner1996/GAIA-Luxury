import { useEffect } from 'react';
import { X, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/gaiaData';
import { lockBodyScroll } from '../utils/scrollLock';

export type InfoModalType =
  | null
  | 'about'
  | 'contact'
  | 'location'
  | 'account'
  | 'terms'
  | 'privacy'
  | 'shipping';

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!type) return;
    return lockBodyScroll();
  }, [type]);

  if (!type) return null;

  const contentMap: Record<Exclude<InfoModalType, null>, { eyebrow: string; title: string; body: React.ReactNode }> = {
    about: {
      eyebrow: 'About GAIA Luxury',
      title: 'Timeless Structure, Crafted in Bahrain',
      body: (
        <div className="space-y-4 text-sm leading-relaxed text-[#5e574b]">
          <p>
            Originating in the Kingdom of Bahrain and inspired by Gaia, the mother of Earth, GAIA
            Luxury creates contemporary architectural handbags, shoes, travel luggage, leather-style
            notebooks, fine perfumes, silk scarves, and crystal-embellished headbands.
          </p>
          <p>
            Every signature line — from Pocketino and Pyramid Bag to Comfy Loafers, M Shoes, and
            Oro Eau de Parfum — balances structured poise, strength, and enduring feminine elegance.
          </p>
        </div>
      ),
    },
    contact: {
      eyebrow: 'Client Concierge',
      title: 'Get In Touch',
      body: (
        <div className="space-y-4 text-sm text-[#5e574b]">
          <p className="leading-relaxed">
            Our Bahrain concierge team is pleased to assist with sizing, private styling, gifting,
            and international orders.
          </p>
          <div className="space-y-3 border-t border-[#e6e2da] pt-4">
            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center gap-3 text-[#1e1b16] hover:text-[#8c6a2e]"
            >
              <Phone className="h-4 w-4 text-[#cb9f56]" strokeWidth={1.6} />
              <span className="tabular-nums">{CONTACT_INFO.phone}</span>
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              className="flex items-center gap-3 text-[#1e1b16] hover:text-[#8c6a2e]"
            >
              <Mail className="h-4 w-4 text-[#cb9f56]" strokeWidth={1.6} />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <div className="flex items-center gap-3 text-[#1e1b16]">
              <MapPin className="h-4 w-4 text-[#cb9f56]" strokeWidth={1.6} />
              <span>{CONTACT_INFO.location}</span>
            </div>
          </div>
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex h-11 w-full items-center justify-center gap-2 bg-[#231f18] text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[#383126]"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      ),
    },
    location: {
      eyebrow: 'Boutique & Studio',
      title: 'Visit Us in Bahrain',
      body: (
        <div className="space-y-4 text-sm leading-relaxed text-[#5e574b]">
          <p>
            Experience GAIA Luxury collections in person in{' '}
            <span className="font-medium text-[#1e1b16]">{CONTACT_INFO.location}</span>.
          </p>
          <p>
            Reach our client team on{' '}
            <a href={CONTACT_INFO.phoneHref} className="text-[#1e1b16] underline">
              {CONTACT_INFO.phone}
            </a>{' '}
            or email{' '}
            <a href={CONTACT_INFO.emailHref} className="text-[#1e1b16] underline">
              {CONTACT_INFO.email}
            </a>{' '}
            for private viewing appointments.
          </p>
        </div>
      ),
    },
    account: {
      eyebrow: 'Client Access',
      title: 'My Account',
      body: (
        <div className="space-y-4 text-sm text-[#5e574b]">
          <p className="leading-relaxed">
            For order tracking, past purchases, or wishlist requests, connect directly with your
            GAIA Luxury advisor via phone or email.
          </p>
          <div className="flex flex-col gap-3 pt-2">
            <a
              href={CONTACT_INFO.emailHref}
              className="flex h-11 items-center justify-center bg-[#231f18] text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[#383126]"
            >
              Email Client Services
            </a>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center justify-center border border-[#231f18] text-xs font-medium tracking-[0.14em] text-[#231f18] uppercase hover:bg-[#f4ece0]"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      ),
    },
    shipping: {
      eyebrow: 'Delivery & Currencies',
      title: 'Bahrain, GCC & International',
      body: (
        <p className="text-sm leading-relaxed text-[#5e574b]">
          GAIA Luxury supports multi-currency pricing across BHD, AED, SAR, QAR, KWD, OMR, USD, and
          EUR. Orders are dispatched directly from the Kingdom of Bahrain with personal concierge
          tracking provided via WhatsApp and email.
        </p>
      ),
    },
    terms: {
      eyebrow: 'Legal',
      title: 'Terms & Conditions',
      body: (
        <p className="text-sm leading-relaxed text-[#5e574b]">
          All designs, photography, trademarks, and the interlocking GAIA Luxury emblem are owned by
          GAIA Luxury, Kingdom of Bahrain. Prices displayed in non-BHD currencies are indicative
          conversions from BHD base pricing.
        </p>
      ),
    },
    privacy: {
      eyebrow: 'Legal',
      title: 'Privacy Policy',
      body: (
        <p className="text-sm leading-relaxed text-[#5e574b]">
          GAIA Luxury respects your privacy. Contact details shared for order inquiries or newsletter
          updates are used solely to deliver client service and collection announcements. To request
          removal at any time, email{' '}
          <a href={CONTACT_INFO.emailHref} className="text-[#1e1b16] underline">
            {CONTACT_INFO.email}
          </a>
          .
        </p>
      ),
    },
  };

  const active = contentMap[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-gaia-fade"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl animate-gaia-modal sm:p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center text-[#1e1b16] hover:bg-[#f7f6f3] sm:right-4 sm:top-4 sm:h-9 sm:w-9"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>

        <p className="pr-8 text-xs font-medium tracking-[0.14em] text-[#8c6a2e] uppercase">
          {active.eyebrow}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-normal leading-tight text-[#1e1b16] sm:text-3xl">
          {active.title}
        </h3>
        <div className="my-4 h-px w-full bg-[#e6e2da] sm:my-5" />
        {active.body}
      </div>
    </div>
  );
}
