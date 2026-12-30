import { useEffect } from 'react';

interface ImageMotionPolishProps {
  activeOption: string;
}

/**
 * Applies smooth, compositor-only entrance reveals to editorial and product images
 * across every layout option while releasing transforms back to `none` after settle
 * so every photograph renders at full native DPR sharpness with zero blur.
 */
export function ImageMotionPolish({ activeOption }: ImageMotionPolishProps) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const observed = new WeakSet<HTMLImageElement>();
    const pendingTimers: number[] = [];

    const revealImage = (img: HTMLImageElement, delayMs = 0) => {
      if (img.dataset.gaiaImgReady === 'true') return;
      if (delayMs > 0) {
        const id = window.setTimeout(() => {
          img.dataset.gaiaImgReady = 'true';
        }, delayMs);
        pendingTimers.push(id);
      } else {
        img.dataset.gaiaImgReady = 'true';
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let stagger = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const img = entry.target as HTMLImageElement;
          const delay = Math.min(stagger * 55, 220);
          stagger += 1;

          if (img.complete) {
            revealImage(img, delay);
          } else {
            const onLoad = () => revealImage(img, delay);
            img.addEventListener('load', onLoad, { once: true });
            img.addEventListener('error', onLoad, { once: true });
          }

          observer.unobserve(img);
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -8px 0px' }
    );

    const registerImages = () => {
      const imgs = document.querySelectorAll<HTMLImageElement>('main img, section img');
      const viewportLimit = window.innerHeight + 80;

      imgs.forEach((img) => {
        if (observed.has(img)) return;
        // Skip hero slider/banner images that already run their dedicated hero settle animation
        if (img.classList.contains('animate-gaia-hero-img')) return;
        // Skip tiny icons, brand marks, and payment badges
        const rect = img.getBoundingClientRect();
        if (rect.height > 0 && rect.height < 64 && rect.width < 120) return;
        if (img.closest('header') || img.closest('footer')) return;

        observed.add(img);
        img.classList.add('gaia-img-smooth');

        // Reveal above-the-fold images immediately so they never stall invisible
        if (rect.top < viewportLimit) {
          if (img.complete) {
            requestAnimationFrame(() => revealImage(img));
          } else {
            const onLoad = () => revealImage(img);
            img.addEventListener('load', onLoad, { once: true });
            img.addEventListener('error', onLoad, { once: true });
          }
        } else {
          observer.observe(img);
        }
      });
    };

    // Wait one frame for the newly switched option tree to mount
    const initFrame = window.requestAnimationFrame(registerImages);

    // Watch for paginated carousels / tabs / search results adding new images
    const mutationObserver = new MutationObserver(() => {
      registerImages();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(initFrame);
      pendingTimers.forEach((id) => window.clearTimeout(id));
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [activeOption]);

  return null;
}
