import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { HomepageOptionId, HomepageOptionMeta, HOMEPAGE_OPTIONS } from '../data/homepageOptions';

const CAPTURE_WIDTH = 1440;
const MAX_CANVAS_SIDE = 14500;
const MAX_CANVAS_AREA = 40_000_000;

export interface CapturedPageData {
  option: HomepageOptionMeta;
  dataUrl: string;
  width: number;
  height: number;
}

export type ExportProgressCallback = (label: string, fraction: number) => void;

function triggerDownload(url: string, filename: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function waitFrames(count = 2): Promise<void> {
  return new Promise((resolve) => {
    let remaining = count;
    const step = () => {
      remaining -= 1;
      if (remaining <= 0) resolve();
      else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

async function waitForIframeAssets(doc: Document): Promise<void> {
  if (doc.fonts?.ready) {
    await doc.fonts.ready.catch(() => {});
  }

  const imgs = Array.from(doc.querySelectorAll('img'));
  imgs.forEach((img) => {
    img.loading = 'eager';
  });

  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const timer = window.setTimeout(resolve, 6000);
          img.addEventListener(
            'load',
            () => {
              window.clearTimeout(timer);
              resolve();
            },
            { once: true }
          );
          img.addEventListener(
            'error',
            () => {
              window.clearTimeout(timer);
              resolve();
            },
            { once: true }
          );
        });
      }
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
    })
  );

  // Force all reveal elements inside the capture stage visible
  doc.querySelectorAll<HTMLElement>('.gaia-reveal').forEach((el) => {
    el.classList.add('is-visible');
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  doc.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
    img.dataset.gaiaImgReady = 'true';
    img.style.opacity = '1';
  });

  await waitFrames(3);
}

function computeSafePixelRatio(width: number, height: number): number {
  const byDim = Math.min(MAX_CANVAS_SIDE / Math.max(1, width), MAX_CANVAS_SIDE / Math.max(1, height));
  const byArea = Math.sqrt(MAX_CANVAS_AREA / Math.max(1, width * height));
  return Math.max(0.75, Math.min(1.5, byDim, byArea));
}

function mountCaptureIframe(optionId: HomepageOptionId): Promise<{
  iframe: HTMLIFrameElement;
  doc: Document;
  target: HTMLElement;
  cleanup: () => void;
}> {
  return new Promise((resolve, reject) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;
    iframe.style.position = 'fixed';
    iframe.style.left = '-10000px';
    iframe.style.top = '0';
    iframe.style.width = `${CAPTURE_WIDTH}px`;
    iframe.style.height = '900px';
    iframe.style.border = '0';
    iframe.style.pointerEvents = 'none';
    iframe.style.opacity = '1';
    iframe.style.zIndex = '-1';
    iframe.style.background = '#ffffff';
    iframe.src = `/?view=${optionId}&preview=capture`;

    const cleanup = () => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error('Capture stage timed out while loading the homepage.'));
    }, 20000);

    iframe.addEventListener(
      'load',
      async () => {
        try {
          const doc = iframe.contentDocument;
          if (!doc) {
            throw new Error('Could not access isolated capture document.');
          }

          // Wait until React renders the capture root inside the iframe
          let target: HTMLElement | null = null;
          for (let attempt = 0; attempt < 80; attempt += 1) {
            target = doc.getElementById('gaia-capture-root');
            if (target && target.children.length > 0) break;
            await new Promise((r) => window.setTimeout(r, 80));
          }
          if (!target) {
            throw new Error('Capture root did not mount in time.');
          }

          await waitForIframeAssets(doc);

          const fullHeight = Math.max(
            target.scrollHeight,
            doc.documentElement.scrollHeight,
            900
          );
          iframe.style.height = `${fullHeight}px`;
          await waitFrames(3);

          window.clearTimeout(timeout);
          resolve({ iframe, doc, target, cleanup });
        } catch (err) {
          window.clearTimeout(timeout);
          cleanup();
          reject(err);
        }
      },
      { once: true }
    );

    iframe.addEventListener(
      'error',
      () => {
        window.clearTimeout(timeout);
        cleanup();
        reject(new Error('Failed to load page preview for export.'));
      },
      { once: true }
    );

    document.body.appendChild(iframe);
  });
}

async function renderNodeToJpeg(target: HTMLElement, width: number, height: number): Promise<string> {
  const pixelRatio = computeSafePixelRatio(width, height);
  const baseOptions = {
    width,
    height,
    canvasWidth: Math.round(width * pixelRatio),
    canvasHeight: Math.round(height * pixelRatio),
    pixelRatio,
    quality: 0.9,
    backgroundColor: '#ffffff',
    cacheBust: false,
    filter: (node: HTMLElement) => {
      if (!(node instanceof Element)) return true;
      if (node.getAttribute('aria-label') === 'Switch homepage design option') return false;
      if (node.getAttribute('aria-label') === 'Chat with GAIA Luxury Concierge on WhatsApp') return false;
      return true;
    },
  };

  try {
    return await toJpeg(target, baseOptions);
  } catch {
    // Fallback cleanly if remote font CSS embedding hits CORS restrictions
    return await toJpeg(target, { ...baseOptions, skipFonts: true });
  }
}

export async function captureOptionFullPage(
  optionId: HomepageOptionId
): Promise<CapturedPageData> {
  const option = HOMEPAGE_OPTIONS.find((item) => item.id === optionId);
  if (!option) throw new Error('Unknown homepage option.');

  const { target, doc, cleanup } = await mountCaptureIframe(optionId);
  try {
    const width = CAPTURE_WIDTH;
    const height = Math.max(target.scrollHeight, doc.documentElement.scrollHeight, 900);
    const dataUrl = await renderNodeToJpeg(target, width, height);
    return { option, dataUrl, width, height };
  } finally {
    cleanup();
  }
}

export async function exportSingleJpg(
  optionId: HomepageOptionId,
  onProgress?: ExportProgressCallback
): Promise<void> {
  const option = HOMEPAGE_OPTIONS.find((o) => o.id === optionId);
  onProgress?.(`Preparing ${option?.label ?? 'JPG'}...`, 0.25);
  const captured = await captureOptionFullPage(optionId);
  onProgress?.(`Saving ${captured.option.label} JPG...`, 0.9);
  triggerDownload(captured.dataUrl, `${captured.option.fileStem}.jpg`);
  onProgress?.('Done', 1);
}

export async function exportSinglePdf(
  optionId: HomepageOptionId,
  onProgress?: ExportProgressCallback
): Promise<void> {
  const option = HOMEPAGE_OPTIONS.find((o) => o.id === optionId);
  onProgress?.(`Preparing ${option?.label ?? 'PDF'}...`, 0.25);
  const captured = await captureOptionFullPage(optionId);
  onProgress?.(`Building ${captured.option.label} PDF proof...`, 0.85);

  const pdf = new jsPDF({
    orientation: captured.height >= captured.width ? 'portrait' : 'landscape',
    unit: 'px',
    format: [captured.width, captured.height],
    hotfixes: ['px_scaling'],
  });
  pdf.addImage(captured.dataUrl, 'JPEG', 0, 0, captured.width, captured.height, undefined, 'FAST');
  pdf.save(`${captured.option.fileStem}.pdf`);
  onProgress?.('Done', 1);
}

export async function exportAllJpgs(
  onProgress?: ExportProgressCallback
): Promise<void> {
  const total = HOMEPAGE_OPTIONS.length;
  for (let i = 0; i < total; i += 1) {
    const opt = HOMEPAGE_OPTIONS[i];
    onProgress?.(`Exporting JPG ${i + 1} of ${total} (${opt.label})...`, (i + 0.2) / total);
    const captured = await captureOptionFullPage(opt.id);
    triggerDownload(captured.dataUrl, `${captured.option.fileStem}.jpg`);
    onProgress?.(`Downloaded ${opt.label} (${i + 1}/${total})`, (i + 1) / total);
    if (i < total - 1) {
      await new Promise((r) => window.setTimeout(r, 350));
    }
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

async function buildCoverIndexDataUrl(capturedPages: CapturedPageData[]): Promise<string> {
  const width = 1440;
  const height = 900;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not initialize cover canvas.');

  await document.fonts?.ready.catch(() => {});

  // Warm neutral editorial background matching cover page
  ctx.fillStyle = '#f4f1ec';
  ctx.fillRect(0, 0, width, height);

  // Subtle hairline frame
  ctx.strokeStyle = '#ddd6ca';
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // Centered brand logo
  try {
    const logo = await loadImage('/assets/gaia/gaia-logo.png');
    const logoH = 52;
    const logoW = (logo.naturalWidth / Math.max(1, logo.naturalHeight)) * logoH;
    ctx.drawImage(logo, (width - logoW) / 2, 86, logoW, logoH);
  } catch {
    ctx.fillStyle = '#8c6a2e';
    ctx.font = '500 22px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('GAIA LUXURY', width / 2, 120);
  }

  // Title
  ctx.fillStyle = '#1e1b16';
  ctx.textAlign = 'center';
  ctx.font = '400 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Homepage Options', width / 2, 198);

  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  ctx.fillStyle = '#6d6558';
  ctx.font = '500 13px "DM Sans", -apple-system, sans-serif';
  ctx.fillText(`Client Presentation Deck  ·  ${capturedPages.length} Full-Page Proofs  ·  ${dateStr}`, width / 2, 232);

  // 2×2 clean index grid with top-cropped real proof thumbnails
  const cols = 2;
  const gridLeft = 104;
  const gridTop = 278;
  const colGap = 48;
  const rowGap = 38;
  const cardW = (width - gridLeft * 2 - colGap) / cols;
  const cardH = 248;

  for (let i = 0; i < capturedPages.length; i += 1) {
    const item = capturedPages[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = gridLeft + col * (cardW + colGap);
    const y = gridTop + row * (cardH + rowGap);

    // Clean top thumbnail frame
    const thumbH = 198;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, cardW, thumbH);
    ctx.strokeStyle = '#d8d1c5';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, cardW, thumbH);

    try {
      const thumbImg = await loadImage(item.dataUrl);
      const srcRatio = cardW / thumbH;
      const cropH = Math.min(thumbImg.naturalHeight, thumbImg.naturalWidth / srcRatio);
      ctx.drawImage(thumbImg, 0, 0, thumbImg.naturalWidth, cropH, x, y, cardW, thumbH);
    } catch {
      // Leave crisp paper frame if image fails
    }

    // Hairline + single-line index label below thumbnail
    ctx.beginPath();
    ctx.moveTo(x, y + thumbH + 14);
    ctx.lineTo(x + cardW, y + thumbH + 14);
    ctx.strokeStyle = '#d8d1c5';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#8c6a2e';
    ctx.font = '600 13px "DM Sans", -apple-system, sans-serif';
    ctx.fillText(item.option.number, x, y + thumbH + 38);

    ctx.fillStyle = '#1e1b16';
    ctx.font = '600 15px "DM Sans", -apple-system, sans-serif';
    ctx.fillText(`${item.option.label} — ${item.option.title}`, x + 30, y + thumbH + 38);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#6d6558';
    ctx.font = '400 12px "DM Sans", -apple-system, sans-serif';
    ctx.fillText(`Page ${i + 2}`, x + cardW, y + thumbH + 38);
  }

  return canvas.toDataURL('image/jpeg', 0.92);
}

export async function exportAllPdfDeck(
  onProgress?: ExportProgressCallback
): Promise<void> {
  const capturedPages: CapturedPageData[] = [];
  const total = HOMEPAGE_OPTIONS.length;

  for (let i = 0; i < total; i += 1) {
    const opt = HOMEPAGE_OPTIONS[i];
    onProgress?.(`Capturing ${opt.label} (${i + 1} of ${total})...`, (i + 0.25) / (total + 1));
    const data = await captureOptionFullPage(opt.id);
    capturedPages.push(data);
  }

  onProgress?.('Assembling combined PDF presentation deck...', 0.88);
  const coverDataUrl = await buildCoverIndexDataUrl(capturedPages);

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [1440, 900],
    hotfixes: ['px_scaling'],
  });
  pdf.addImage(coverDataUrl, 'JPEG', 0, 0, 1440, 900, undefined, 'FAST');

  for (const page of capturedPages) {
    pdf.addPage([page.width, page.height], page.height >= page.width ? 'portrait' : 'landscape');
    pdf.addImage(page.dataUrl, 'JPEG', 0, 0, page.width, page.height, undefined, 'FAST');
  }

  pdf.save('gaia-homepage-options-deck.pdf');
  onProgress?.('Done', 1);
}
