import { renderKatex } from '@/lib/katex';
import type { ExportFormat } from '@/types/math';

interface ExportOptions {
  /** The LaTeX source of the equation. */
  latex: string;
  /** File name without extension. */
  basename?: string;
  /** Render with a dark background instead of white. */
  dark?: boolean;
}

const LIGHT = { background: '#ffffff', foreground: '#18181b' };
const DARK = { background: '#0a0a0e', foreground: '#f4f4f5' };

const SVG_NS = 'http://www.w3.org/2000/svg';
const EXPORT_FONT_SIZE = 44;
const EXPORT_PADDING = 48;
const PIXEL_RATIO = 3;

let fontCssCache: string | null = null;
let katexCssCache: string | null = null;

/* ── Offscreen rendering node ─────────────────────────────────────────────── */

function createOffscreenNode(latex: string, dark: boolean): HTMLElement {
  const palette = dark ? DARK : LIGHT;
  const node = document.createElement('div');
  node.setAttribute('aria-hidden', 'true');
  node.style.cssText = [
    'position:fixed',
    'left:-99999px',
    'top:0',
    'z-index:-1',
    `background-color:${palette.background}`,
    `color:${palette.foreground}`,
    `padding:${EXPORT_PADDING}px`,
    `font-size:${EXPORT_FONT_SIZE}px`,
    'line-height:1.5',
    'white-space:nowrap',
  ].join(';');
  node.innerHTML = renderKatex(latex, true);
  const display = node.querySelector<HTMLElement>('.katex-display');
  if (display) display.style.margin = '0';
  document.body.appendChild(node);
  return node;
}

async function withRenderedNode<T>(
  latex: string,
  dark: boolean,
  render: (node: HTMLElement) => Promise<T>,
): Promise<T> {
  const node = createOffscreenNode(latex, dark);
  try {
    return await render(node);
  } finally {
    node.remove();
  }
}

/* ── Font + KaTeX CSS embedding ───────────────────────────────────────────── */

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function fontMimeFromUrl(url: string): string {
  if (url.endsWith('.woff2')) return 'font/woff2';
  if (url.endsWith('.woff')) return 'font/woff';
  if (url.endsWith('.ttf')) return 'font/ttf';
  if (url.endsWith('.otf')) return 'font/otf';
  return 'application/octet-stream';
}

async function fetchAsDataUrl(url: string): Promise<string | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const buffer = await response.arrayBuffer();
    return `data:${fontMimeFromUrl(url)};base64,${arrayBufferToBase64(buffer)}`;
  } catch {
    return null;
  }
}

function readableRules(sheet: CSSStyleSheet): CSSRule[] {
  try {
    return Array.from(sheet.cssRules);
  } catch {
    // Cross-origin or otherwise unreadable stylesheet.
    return [];
  }
}

/**
 * All @font-face rules in the document, with their sources converted to
 * base64 data URLs so the SVG rasterization is fully self-contained.
 */
async function getEmbeddedFontCss(): Promise<string> {
  if (fontCssCache !== null) return fontCssCache;
  const chunks: string[] = [];
  const urlPattern = /url\((['"]?)([^'")]+)\1\)/g;

  for (const sheet of Array.from(document.styleSheets)) {
    // Font URLs inside a stylesheet are relative to the stylesheet itself.
    const baseUrl = sheet.href ?? document.baseURI;
    for (const rule of readableRules(sheet)) {
      if (!(rule instanceof CSSFontFaceRule)) continue;
      let embedded = rule.cssText;
      const urls: string[] = [];
      for (const match of embedded.matchAll(urlPattern)) {
        urls.push(match[2]);
      }
      for (const url of urls) {
        const dataUrl = await fetchAsDataUrl(new URL(url, baseUrl).href);
        if (dataUrl) {
          embedded = embedded.split(url).join(dataUrl);
        }
      }
      chunks.push(embedded);
    }
  }

  fontCssCache = chunks.join('\n');
  return fontCssCache;
}

/**
 * Every non-font rule that touches the KaTeX tree, so the rendered
 * equation keeps its exact layout inside the exported SVG.
 */
function getKatexCss(): string {
  if (katexCssCache !== null) return katexCssCache;
  const chunks: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    for (const rule of readableRules(sheet)) {
      if (rule instanceof CSSFontFaceRule) continue;
      if (rule.cssText.includes('.katex')) {
        chunks.push(rule.cssText);
      }
    }
  }
  katexCssCache = chunks.join('\n');
  return katexCssCache;
}

/* ── SVG rasterization ────────────────────────────────────────────────────── */

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The browser could not rasterize the equation.'));
    image.src = src;
  });
}

async function buildSvgDocument(
  node: HTMLElement,
): Promise<{ markup: string; width: number; height: number }> {
  const rect = node.getBoundingClientRect();
  const width = Math.max(Math.ceil(rect.width), 1);
  const height = Math.max(Math.ceil(rect.height), 1);

  const [fontCss, katexCss] = await Promise.all([getEmbeddedFontCss(), getKatexCss()]);

  const clone = node.cloneNode(true) as HTMLElement;
  clone.style.position = 'static';
  clone.style.left = '0';
  clone.style.top = '0';

  const style = document.createElement('style');
  style.textContent = `${fontCss}\n${katexCss}`;

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('xmlns', SVG_NS);
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));

  const foreignObject = document.createElementNS(SVG_NS, 'foreignObject');
  foreignObject.setAttribute('width', '100%');
  foreignObject.setAttribute('height', '100%');
  foreignObject.appendChild(style);
  foreignObject.appendChild(clone);
  svg.appendChild(foreignObject);

  return { markup: new XMLSerializer().serializeToString(svg), width, height };
}

async function rasterizeNode(node: HTMLElement): Promise<HTMLCanvasElement> {
  const { markup, width, height } = await buildSvgDocument(node);
  const image = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`);

  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * PIXEL_RATIO);
  canvas.height = Math.ceil(height * PIXEL_RATIO);
  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Canvas rendering is not available in this browser.');
  }
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/* ── Download helpers ──────────────────────────────────────────────────────── */

function triggerDownload(url: string, filename: string): void {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function getImageDimensions(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const image = document.createElement('img');
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => reject(new Error('Could not read the rendered equation image.'));
    image.src = dataUrl;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Could not encode the image.'))),
      'image/png',
    );
  });
}

/* ── Public API ────────────────────────────────────────────────────────────── */

/** Download the rendered equation as a PNG file. */
export async function exportAsPng({ latex, basename, dark = false }: ExportOptions): Promise<void> {
  await withRenderedNode(latex, dark, async (node) => {
    const canvas = await rasterizeNode(node);
    triggerDownload(canvas.toDataURL('image/png'), `${basename ?? 'mathstudio-equation'}.png`);
  });
}

/** Download the rendered equation as a standalone SVG file (fonts embedded). */
export async function exportAsSvg({ latex, basename, dark = false }: ExportOptions): Promise<void> {
  await withRenderedNode(latex, dark, async (node) => {
    const { markup } = await buildSvgDocument(node);
    const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `${basename ?? 'mathstudio-equation'}.svg`);
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  });
}

/** Export the rendered equation as a single-page PDF (always white background). */
export async function exportAsPdf({ latex, basename }: ExportOptions): Promise<void> {
  const { jsPDF } = await import('jspdf');
  await withRenderedNode(latex, false, async (node) => {
    const canvas = await rasterizeNode(node);
    const dataUrl = canvas.toDataURL('image/png');
    const { width, height } = await getImageDimensions(dataUrl);

    const pdf = new jsPDF({
      unit: 'pt',
      format: 'a4',
      orientation: width > height ? 'landscape' : 'portrait',
    });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 48;
    const availableWidth = pageWidth - margin * 2;
    const availableHeight = pageHeight - margin * 2;
    // Canvas pixels are 3× CSS pixels; 0.25 puts the equation at natural
    // size in points, 0.33 allows a slight upscale for small equations.
    const scale = Math.min(availableWidth / width, availableHeight / height, 0.33);
    const renderWidth = width * scale;
    const renderHeight = height * scale;
    const x = (pageWidth - renderWidth) / 2;
    const y = (pageHeight - renderHeight) / 2;
    pdf.addImage(dataUrl, 'PNG', x, y, renderWidth, renderHeight);
    pdf.save(`${basename ?? 'mathstudio-equation'}.pdf`);
  });
}

export type ImageCopyResult = 'success' | 'unsupported' | 'error';

/**
 * Copy the rendered equation to the clipboard as a PNG image.
 * Returns `unsupported` on browsers without image clipboard support (e.g. Firefox).
 */
export async function copyEquationAsImage({
  latex,
  dark = false,
}: Omit<ExportOptions, 'basename'>): Promise<ImageCopyResult> {
  if (!('ClipboardItem' in window) || !navigator.clipboard?.write) {
    return 'unsupported';
  }
  try {
    const blob = await withRenderedNode(latex, dark, async (node) => {
      const canvas = await rasterizeNode(node);
      return canvasToBlob(canvas);
    });
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return 'success';
  } catch {
    return 'error';
  }
}

export function getExportFilename(format: ExportFormat): string {
  return `mathstudio-equation.${format}`;
}
