import { useEffect, useRef, useState } from 'react';
import { Download, FileText, ArrowUpRight } from 'lucide-react';
import { HomepageOptionMeta } from '../data/homepageOptions';

interface DeviceMockupCardProps {
  option: HomepageOptionMeta;
  onOpen: () => void;
  onExportJpg: () => void;
  onExportPdf: () => void;
  busyAction: 'jpg' | 'pdf' | null;
  globalBusy: boolean;
}

const DESKTOP_W = 1440;
const DESKTOP_H = 900;
const MOBILE_W = 390;
const MOBILE_H = 844;

export function DeviceMockupCard({
  option,
  onOpen,
  onExportJpg,
  onExportPdf,
  busyAction,
  globalBusy,
}: DeviceMockupCardProps) {
  const laptopScreenRef = useRef<HTMLDivElement>(null);
  const phoneScreenRef = useRef<HTMLDivElement>(null);
  const [laptopScale, setLaptopScale] = useState(0.35);
  const [phoneScale, setPhoneScale] = useState(0.28);

  useEffect(() => {
    const laptopEl = laptopScreenRef.current;
    const phoneEl = phoneScreenRef.current;
    if (!laptopEl || !phoneEl) return;

    const updateScales = () => {
      const lw = laptopEl.getBoundingClientRect().width;
      const pw = phoneEl.getBoundingClientRect().width;
      if (lw > 0) setLaptopScale(lw / DESKTOP_W);
      if (pw > 0) setPhoneScale(pw / MOBILE_W);
    };

    updateScales();
    const ro = new ResizeObserver(updateScales);
    ro.observe(laptopEl);
    ro.observe(phoneEl);
    return () => ro.disconnect();
  }, []);

  const desktopSrc = `/?view=${option.id}&preview=desktop`;
  const mobileSrc = `/?view=${option.id}&preview=mobile`;

  return (
    <article className="flex flex-col">
      {/* Interactive Device Stage: Clicking either laptop or phone opens the live option */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${option.label}: ${option.title}`}
        className="group relative block w-full cursor-pointer pb-[6%] pt-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8c6a2e] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1ec]"
      >
        {/* Laptop Mockup */}
        <div className="relative w-[91%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          {/* Dark Display Lid */}
          <div className="gaia-laptop-shadow relative rounded-t-[14px] border border-[#2f2e32] bg-[#171719] p-[1.9%] pb-[2.2%] sm:rounded-t-[16px]">
            {/* Tiny Webcam Dot */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[0.85%] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-[#36363b] ring-1 ring-[#0d0d0f] sm:h-[5px] sm:w-[5px]"
            />
            {/* True 1440×900 Desktop Screen */}
            <div
              ref={laptopScreenRef}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-white sm:rounded-[5px]"
            >
              <iframe
                src={desktopSrc}
                title={`${option.label} Desktop Preview`}
                loading="lazy"
                tabIndex={-1}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 border-0 bg-white"
                style={{
                  width: `${DESKTOP_W}px`,
                  height: `${DESKTOP_H}px`,
                  transform: `scale(${laptopScale})`,
                  transformOrigin: 'top left',
                }}
              />
              {/* Subtle glass sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/[0.04]"
              />
            </div>
          </div>

          {/* Tapered Metallic Laptop Base */}
          <div className="relative -mx-[3.8%] h-[10px] rounded-b-[10px] bg-gradient-to-b from-[#d8d5cf] via-[#b8b4ad] to-[#8e8a83] shadow-[0_10px_22px_-6px_rgba(30,27,22,0.28)] sm:h-[12px] sm:rounded-b-[12px]">
            {/* Center Thumb Notch */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-[3.5px] w-[14%] -translate-x-1/2 rounded-b-[5px] bg-gradient-to-b from-[#7a7670] to-[#a9a59e] sm:h-[4px]"
            />
            {/* Soft bottom rim highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[2%] bottom-[1px] h-[1px] bg-white/30"
            />
          </div>
          {/* Soft Ground Contact Shadow */}
          <div
            aria-hidden="true"
            className="mx-auto mt-0.5 h-[8px] w-[96%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(30,27,22,0.22)_0%,transparent_72%)]"
          />
        </div>

        {/* Overlapping Smartphone Mockup (Bottom-Right Corner) */}
        <div className="gaia-phone-shadow absolute bottom-[2%] right-0 z-10 w-[23.5%] min-w-[78px] max-w-[144px] rounded-[18px] border border-[#323236] bg-[#141416] p-[1.1%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 sm:rounded-[22px]">
          {/* True 390×844 Mobile Screen */}
          <div
            ref={phoneScreenRef}
            className="relative aspect-[390/844] w-full overflow-hidden rounded-[13px] bg-white sm:rounded-[16px]"
          >
            <iframe
              src={mobileSrc}
              title={`${option.label} Mobile Preview`}
              loading="lazy"
              tabIndex={-1}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 border-0 bg-white"
              style={{
                width: `${MOBILE_W}px`,
                height: `${MOBILE_H}px`,
                transform: `scale(${phoneScale})`,
                transformOrigin: 'top left',
              }}
            />

            {/* Subtle Dynamic Island Notch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[2.4%] z-10 h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-[#111113]"
            />

            {/* Subtle Home Indicator Bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[1.8%] left-1/2 z-10 h-[2.5px] w-[36%] -translate-x-1/2 rounded-full bg-[#1e1b16]/45 ring-1 ring-white/40 sm:h-[3px]"
            />
          </div>
        </div>
      </button>

      {/* Single Hairline Divider */}
      <div className="mt-4 border-t border-[#d8d1c5]" />

      {/* One Clean Row Below Device Pair */}
      <div className="flex items-center justify-between gap-3 pt-3.5">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="shrink-0 text-[11px] font-semibold tracking-[0.06em] text-[#8c6a2e] tabular-nums">
            {option.number}
          </span>
          <span className="shrink-0 text-[12px] font-medium text-[#5e574b]">
            {option.label}
          </span>
          <span aria-hidden="true" className="shrink-0 text-[#b7afa1]">
            ·
          </span>
          <h2 className="truncate font-sans text-[13px] font-semibold tracking-[-0.01em] text-[#1e1b16] sm:text-[14px]">
            {option.title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap bg-[#231f18] px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-[#3a3327] sm:px-3"
          >
            Open
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={onExportJpg}
            disabled={globalBusy}
            className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap border border-[#cbc3b6] bg-white px-2.5 text-[11px] font-medium text-[#231f18] transition-colors hover:border-[#231f18] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-3 w-3" strokeWidth={1.7} />
            {busyAction === 'jpg' ? '...' : 'JPG'}
          </button>
          <button
            type="button"
            onClick={onExportPdf}
            disabled={globalBusy}
            className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap border border-[#cbc3b6] bg-white px-2.5 text-[11px] font-medium text-[#231f18] transition-colors hover:border-[#231f18] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileText className="h-3 w-3" strokeWidth={1.7} />
            {busyAction === 'pdf' ? '...' : 'PDF'}
          </button>
        </div>
      </div>
    </article>
  );
}
