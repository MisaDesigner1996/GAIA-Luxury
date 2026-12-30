import { CONTACT_INFO, ProductCategory } from '../data/gaiaData';
import type { InfoModalType } from './InfoModal';
import { PaymentLogos } from './PaymentLogos';
import { Reveal } from './Reveal';
import { FooterAccordion } from './FooterAccordion';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onOpenBag: () => void;
  onOpenInfo: (type: InfoModalType) => void;
}

export function Footer({ onSelectCategory, onOpenInfo }: FooterProps) {
  return (
    <footer className="border-t border-[#e6e2da] bg-[#faf9f6] text-[#3a342b]">
      <div className="mx-auto max-w-[1366px] px-6 py-10 md:px-10 md:py-14">
        <Reveal className="flex flex-col md:grid md:grid-cols-4 md:gap-10">
          {/* Column 1: Original GAIA Logo */}
          <div className="mb-6 flex items-center justify-center md:mb-0 md:items-start md:justify-start">
            <img
              src="/assets/gaia/gaia-logo.png"
              alt="GAIA"
              className="h-12 w-auto object-contain md:h-14"
            />
          </div>

          {/* Column 2: Categories (Verbatim) */}
          <FooterAccordion
            title="Categories"
            className="border-t border-[#e6e2da] md:border-t-0"
            headingClassName="text-[12px] font-semibold text-[#1e1b16]"
            bodyClassName="mt-0 md:mt-4"
            borderClassName="border-b border-[#e6e2da]"
            iconClassName="text-[#1e1b16]"
          >
            <ul className="space-y-1 text-[13px] text-[#5e574b] md:space-y-2.5 md:text-[12.5px]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Bags')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Shoes &amp; bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Notebooks')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Notebooks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Perfumes & Scarves')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Perfumes &amp; Scarves
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Headbands')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Headbands
                </button>
              </li>
            </ul>
          </FooterAccordion>

          {/* Column 3: General (Verbatim) */}
          <FooterAccordion
            title="General"
            headingClassName="text-[12px] font-semibold text-[#1e1b16]"
            bodyClassName="mt-0 md:mt-4"
            borderClassName="border-b border-[#e6e2da]"
            iconClassName="text-[#1e1b16]"
          >
            <ul className="space-y-1 text-[13px] text-[#5e574b] md:space-y-2.5 md:text-[12.5px]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('about')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('location')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Location
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('terms')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('contact')}
                  className="flex min-h-[38px] w-full items-center text-left transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:w-auto"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </FooterAccordion>

          {/* Column 4: Get In Touch + App Badges */}
          <div className="flex flex-col">
            <FooterAccordion
              title="Get In Touch"
              headingClassName="text-[12px] font-semibold text-[#1e1b16]"
              bodyClassName="mt-0 md:mt-2.5"
              borderClassName="border-b border-[#e6e2da]"
              iconClassName="text-[#1e1b16]"
              className="md:order-2 md:mt-6"
            >
              <ul className="space-y-1 text-[13px] text-[#5e574b] md:space-y-1.5 md:text-[12.5px]">
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="flex min-h-[38px] items-center tabular-nums transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="flex min-h-[38px] items-center break-all transition-colors hover:text-[#1e1b16] md:inline-block md:min-h-0 md:break-normal"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
              </ul>
            </FooterAccordion>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 md:order-1 md:mt-0 md:justify-start">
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
      </div>

      {/* Provided 8-Logo Payment Strip */}
      <div className="border-t border-[#e6e2da] bg-white">
        <div className="mx-auto flex max-w-[1366px] justify-center px-5 py-5 md:px-10">
          <PaymentLogos />
        </div>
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
  );
}
