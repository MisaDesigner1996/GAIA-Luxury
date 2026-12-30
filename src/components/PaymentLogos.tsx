const PAYMENT_BADGES = [
  {
    src: '/assets/gaia/pay-visa.png',
    alt: 'Visa',
    widthClass: 'w-[52px]',
    imgClass: 'h-[14px]',
  },
  {
    src: '/assets/gaia/pay-mastercard.png',
    alt: 'MasterCard',
    widthClass: 'w-[52px]',
    imgClass: 'h-[20px]',
  },
  {
    src: '/assets/gaia/pay-visa-debit.png',
    alt: 'Visa Debit',
    widthClass: 'w-[52px]',
    imgClass: 'h-[20px]',
  },
  {
    src: '/assets/gaia/pay-jcb.png',
    alt: 'JCB',
    widthClass: 'w-[52px]',
    imgClass: 'h-[19px]',
  },
  {
    src: '/assets/gaia/pay-benefit.png',
    alt: 'BENEFIT',
    widthClass: 'w-[52px]',
    imgClass: 'h-[21px]',
  },
  {
    src: '/assets/gaia/pay-paygcc.png',
    alt: 'PayGCC',
    widthClass: 'w-[76px]',
    imgClass: 'h-[15px]',
  },
  {
    src: '/assets/gaia/pay-knet.png',
    alt: 'Knet',
    widthClass: 'w-[52px]',
    imgClass: 'h-[20px]',
  },
  {
    src: '/assets/gaia/pay-mada.png',
    alt: 'mada',
    widthClass: 'w-[52px]',
    imgClass: 'h-[14px]',
  },
] as const;

interface PaymentLogosProps {
  align?: 'center' | 'end';
}

export function PaymentLogos({ align = 'center' }: PaymentLogosProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 ${
        align === 'end' ? 'md:justify-end' : ''
      }`}
      aria-label="Accepted payment methods"
    >
      {PAYMENT_BADGES.map((badge) => (
        <span
          key={badge.alt}
          className={`flex h-[28px] shrink-0 items-center justify-center rounded-[5px] border border-[#e6e2da] bg-white px-1.5 sm:h-[30px] ${badge.widthClass}`}
        >
          <img
            src={badge.src}
            alt={badge.alt}
            referrerPolicy="no-referrer"
            className={`${badge.imgClass} w-auto max-w-full object-contain`}
          />
        </span>
      ))}
    </div>
  );
}
