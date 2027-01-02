import { useState } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { HOMEPAGE_OPTIONS, HomepageOptionId } from '../data/homepageOptions';
import { DeviceMockupCard } from './DeviceMockupCard';
import {
  exportAllJpgs,
  exportAllPdfDeck,
  exportSingleJpg,
  exportSinglePdf,
} from '../utils/exportEngine';

interface PresentationCoverProps {
  onOpenOption: (id: HomepageOptionId) => void;
}

export function PresentationCover({ onOpenOption }: PresentationCoverProps) {
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [progressLabel, setProgressLabel] = useState('');
  const [progressValue, setProgressValue] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isBusy = busyKey !== null;

  const runExport = async (
    key: string,
    task: (onProgress: (label: string, fraction: number) => void) => Promise<void>
  ) => {
    if (isBusy) return;
    setErrorMessage(null);
    setBusyKey(key);
    setProgressLabel('Starting export...');
    setProgressValue(0.08);
    try {
      await task((label, fraction) => {
        setProgressLabel(label);
        setProgressValue(Math.max(0.08, Math.min(1, fraction)));
      });
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Export failed. Please try again.';
      setErrorMessage(msg);
    } finally {
      window.setTimeout(() => {
        setBusyKey(null);
        setProgressLabel('');
        setProgressValue(0);
      }, 280);
    }
  };

  return (
    <main className="min-h-screen bg-[#f4f1ec] text-[#1e1b16]">
      <div className="mx-auto max-w-[1380px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-14">
        {/* Top-Center Cover Title Block */}
        <div className="flex flex-col items-center text-center">
          <img
            src="/assets/gaia/gaia-logo.png"
            alt="GAIA Luxury"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain sm:h-12"
          />

          <h1 className="mt-5 font-serif text-[38px] font-normal leading-[1.08] tracking-[-0.01em] text-[#1e1b16] sm:text-[52px]">
            Homepage Options
          </h1>

          <div className="mt-6 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => runExport('all-pdf', exportAllPdfDeck)}
              disabled={isBusy}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap bg-[#231f18] px-5 text-[12px] font-medium text-white transition-colors hover:bg-[#3a3327] disabled:cursor-not-allowed disabled:opacity-55"
            >
              <FileText className="h-3.5 w-3.5" strokeWidth={1.7} />
              All PDF
            </button>
            <button
              type="button"
              onClick={() => runExport('all-jpg', exportAllJpgs)}
              disabled={isBusy}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap border border-[#c8c0b2] bg-white px-5 text-[12px] font-medium text-[#1e1b16] transition-colors hover:border-[#231f18] disabled:cursor-not-allowed disabled:opacity-55"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
              All JPGs
            </button>
          </div>

          {/* Minimal Inline Progress Bar (Only Visible While Exporting) */}
          {isBusy && (
            <div className="mt-5 w-full max-w-[360px]" role="status" aria-live="polite">
              <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#5e574b]">
                <span className="truncate">{progressLabel}</span>
                <span className="shrink-0 tabular-nums">{Math.round(progressValue * 100)}%</span>
              </div>
              <div className="mt-1.5 h-[2px] w-full overflow-hidden bg-[#ddd6ca]">
                <div
                  className="h-full origin-left bg-[#231f18] transition-transform duration-300 ease-out"
                  style={{ transform: `scaleX(${progressValue})` }}
                />
              </div>
            </div>
          )}

          {/* Dismissible Error Message (Only Visible If an Export Fails) */}
          {errorMessage && (
            <div
              role="alert"
              className="mt-5 inline-flex max-w-[440px] items-center gap-3 border border-[#c9a89d] bg-[#fdf5f3] px-3.5 py-2 text-[12px] text-[#7a2e1d]"
            >
              <span className="text-left">{errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage(null)}
                aria-label="Dismiss error message"
                className="shrink-0 text-[#7a2e1d] transition-opacity hover:opacity-70"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
          )}
        </div>

        {/* Balanced 2-Column Desktop Grid (1-Column on Mobile) */}
        <section
          aria-label="Homepage design options"
          className="mt-12 grid grid-cols-1 gap-x-12 gap-y-14 sm:mt-16 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-16"
        >
          {HOMEPAGE_OPTIONS.map((option) => {
            const busyAction =
              busyKey === `${option.id}-jpg`
                ? 'jpg'
                : busyKey === `${option.id}-pdf`
                  ? 'pdf'
                  : null;

            return (
              <DeviceMockupCard
                key={option.id}
                option={option}
                onOpen={() => onOpenOption(option.id)}
                onExportJpg={() =>
                  runExport(`${option.id}-jpg`, (onProgress) =>
                    exportSingleJpg(option.id, onProgress)
                  )
                }
                onExportPdf={() =>
                  runExport(`${option.id}-pdf`, (onProgress) =>
                    exportSinglePdf(option.id, onProgress)
                  )
                }
                busyAction={busyAction}
                globalBusy={isBusy}
              />
            );
          })}
        </section>
      </div>
    </main>
  );
}
