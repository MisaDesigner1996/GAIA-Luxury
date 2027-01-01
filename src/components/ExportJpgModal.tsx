import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Download, Eye, X } from 'lucide-react';

export interface ExportedPageItem {
  id: 'option1' | 'option2' | 'option3' | 'option4';
  optionLabel: string;
  title: string;
  filename: string;
  src: string;
  dimensions: string;
  sizeLabel: string;
}

const EXPORTED_HOMEPAGES: ExportedPageItem[] = [
  {
    id: 'option1',
    optionLabel: 'Option 1',
    title: 'Wonder Editorial',
    filename: 'gaia-option-1-wonder.jpg',
    src: '/exports/gaia-option-1-wonder.jpg',
    dimensions: '1440 × 11723 px',
    sizeLabel: '2.2 MB',
  },
  {
    id: 'option2',
    optionLabel: 'Option 2',
    title: 'Charles & Keith Grid',
    filename: 'gaia-option-2-charles-keith.jpg',
    src: '/exports/gaia-option-2-charles-keith.jpg',
    dimensions: '1440 × 4434 px',
    sizeLabel: '1.1 MB',
  },
  {
    id: 'option3',
    optionLabel: 'Option 3',
    title: 'Paul Fredrick Maison',
    filename: 'gaia-option-3-paul-fredrick.jpg',
    src: '/exports/gaia-option-3-paul-fredrick.jpg',
    dimensions: '1440 × 6506 px',
    sizeLabel: '1.3 MB',
  },
  {
    id: 'option4',
    optionLabel: 'Option 4',
    title: 'Jashanmal Gallery',
    filename: 'gaia-option-4-jashanmal.jpg',
    src: '/exports/gaia-option-4-jashanmal.jpg',
    dimensions: '1440 × 6048 px',
    sizeLabel: '1.5 MB',
  },
];

function triggerDownload(src: string, filename: string) {
  const link = document.createElement('a');
  link.href = src;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

interface ExportJpgModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportJpgModal({ isOpen, onClose }: ExportJpgModalProps) {
  const [previewItem, setPreviewItem] = useState<ExportedPageItem | null>(null);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [downloadedAll, setDownloadedAll] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setPreviewItem(null);
      setDownloadingAll(false);
      setDownloadedAll(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewItem) {
          setPreviewItem(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, previewItem, onClose]);

  if (!isOpen) return null;

  const handleDownloadAll = () => {
    if (downloadingAll) return;
    setDownloadingAll(true);
    setDownloadedAll(false);
    EXPORTED_HOMEPAGES.forEach((item, index) => {
      window.setTimeout(() => {
        triggerDownload(item.src, item.filename);
        if (index === EXPORTED_HOMEPAGES.length - 1) {
          setDownloadingAll(false);
          setDownloadedAll(true);
          window.setTimeout(() => setDownloadedAll(false), 3000);
        }
      }, index * 420);
    });
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1b1812]/65 p-3 backdrop-blur-[2px] animate-gaia-fade sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Homepage JPG Exports"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90svh] w-full max-w-[920px] flex-col overflow-hidden border border-[#d6d1c7] bg-[#faf9f6] shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#e5e0d7] bg-white px-4 py-3.5 sm:px-6 sm:py-4">
          {previewItem ? (
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#d6d1c7] text-[#231f18] transition-colors hover:bg-[#f2efe9]"
                aria-label="Back to all exports"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>
              <div className="min-w-0">
                <h2 className="truncate text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1e1b16]">
                  {previewItem.optionLabel} — {previewItem.title}
                </h2>
                <p className="text-[11px] text-[#6d6558]">
                  {previewItem.dimensions} · {previewItem.sizeLabel} · JPG
                </p>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.09em] text-[#1e1b16] sm:text-[14px]">
                Homepage JPG Exports
              </h2>
              <p className="mt-0.5 text-[11px] text-[#6d6558] sm:text-[12px]">
                4 separate full-page high-resolution homepage images ready to download.
              </p>
            </div>
          )}

          <div className="flex items-center gap-2">
            {previewItem ? (
              <a
                href={previewItem.src}
                download={previewItem.filename}
                className="inline-flex h-9 items-center gap-2 bg-[#231f18] px-4 text-[10.5px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#3a3327]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                Download JPG
              </a>
            ) : (
              <button
                type="button"
                onClick={handleDownloadAll}
                disabled={downloadingAll}
                className="inline-flex h-9 items-center gap-2 bg-[#231f18] px-3.5 text-[10.5px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#3a3327] disabled:opacity-65 sm:px-4"
              >
                {downloadedAll ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    Downloaded
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                    {downloadingAll ? 'Saving...' : 'Download All (4)'}
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close JPG exports dialog"
              className="flex h-9 w-9 items-center justify-center border border-[#d6d1c7] text-[#231f18] transition-colors hover:bg-[#f2efe9]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Body */}
        {previewItem ? (
          <div className="flex-1 overflow-y-auto bg-[#ece8e1] p-3 sm:p-6">
            <div className="mx-auto max-w-[780px] border border-[#d6d1c7] bg-white shadow-sm">
              <img
                src={previewItem.src}
                alt={`${previewItem.optionLabel} ${previewItem.title} full homepage export`}
                className="block h-auto w-full"
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {EXPORTED_HOMEPAGES.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden border border-[#e0dbd2] bg-white transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="group relative aspect-[16/11] w-full overflow-hidden border-b border-[#ece8e1] bg-[#f4f2ee] text-left"
                    aria-label={`Preview ${item.optionLabel} ${item.title}`}
                  >
                    <img
                      src={item.src}
                      alt={`${item.optionLabel} ${item.title} preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 bg-[#1e1b16]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.07em] text-white opacity-95 backdrop-blur-xs transition-opacity group-hover:bg-[#1e1b16]">
                      <Eye className="h-3 w-3" strokeWidth={1.7} />
                      Preview Full
                    </span>
                  </button>

                  <div className="flex items-center justify-between gap-3 p-3.5 sm:p-4">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8d7441]">
                        {item.optionLabel}
                      </p>
                      <h3 className="mt-0.5 truncate text-[13px] font-medium text-[#1e1b16]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-[#6d6558]">
                        {item.dimensions} · {item.sizeLabel}
                      </p>
                    </div>

                    <a
                      href={item.src}
                      download={item.filename}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-[#231f18] bg-white px-3 text-[10px] font-medium uppercase tracking-[0.08em] text-[#231f18] transition-colors hover:bg-[#231f18] hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                      JPG
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
