import { TouchEvent, useEffect, useRef, useState } from 'react';

export const GAIA_HERO_IMAGES = [
  {
    src: '/assets/aistudio/image_3f19e41e.png',
    alt: 'GAIA Luxury Pocketino leather handbags on sunlit beach',
  },
  {
    src: '/assets/aistudio/image_3b163f3d.png',
    alt: 'GAIA Luxury teal pebbled leather top-handle handbags',
  },
  {
    src: '/assets/aistudio/image_077e1f0e.png',
    alt: 'GAIA Luxury olive green sculpted bucket handbags',
  },
  {
    src: '/assets/aistudio/image_91847bc5.png',
    alt: 'GAIA Luxury burgundy croc tote with crystal headband',
  },
  {
    src: '/assets/aistudio/image_c1a76b9b.png',
    alt: 'GAIA Luxury metallic embossed travel luggage collection',
  },
] as const;

interface HeroBannerSliderProps {
  showDots?: boolean;
  dotsPositionClass?: string;
  intervalMs?: number;
}

export function HeroBannerSlider({
  showDots = true,
  dotsPositionClass = 'bottom-4',
  intervalMs = 5000,
}: HeroBannerSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GAIA_HERO_IMAGES.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) {
      setActiveIndex((prev) => (prev + 1) % GAIA_HERO_IMAGES.length);
    } else {
      setActiveIndex((prev) => (prev - 1 + GAIA_HERO_IMAGES.length) % GAIA_HERO_IMAGES.length);
    }
  };

  return (
    <>
      <div
        className="absolute inset-0 h-full w-full touch-pan-y bg-[#1a1714]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {GAIA_HERO_IMAGES.map((img, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              referrerPolicy="no-referrer"
              aria-hidden={!isActive}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 animate-gaia-hero-img' : 'opacity-0 pointer-events-none'
              }`}
            />
          );
        })}
      </div>

      {showDots && (
        <div
          className={`absolute left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 ${dotsPositionClass}`}
          role="tablist"
          aria-label="Hero banner slides"
        >
          {GAIA_HERO_IMAGES.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View banner ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className="flex h-7 items-center justify-center px-1 focus:outline-none"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/85'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
