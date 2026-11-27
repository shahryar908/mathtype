'use client';

import { ClipboardCopy, FileCode2, FileDown, ImageDown, type LucideIcon } from 'lucide-react';
import { toast } from 'sonner';
import { copyEquationAsImage, exportAsPdf, exportAsPng, exportAsSvg } from '@/lib/export-equation';
import type { ExportFormat } from '@/types/math';
import { cn } from '@/lib/utils';

const DOWNLOAD_EXPORTS: { format: ExportFormat; label: string; hint: string; icon: LucideIcon }[] = [
  { format: 'png', label: 'PNG image', hint: 'High-res raster for docs & slides', icon: ImageDown },
  { format: 'svg', label: 'SVG image', hint: 'Scalable vector for the web', icon: FileCode2 },
  { format: 'pdf', label: 'PDF file', hint: 'Print-ready single page', icon: FileDown },
];

interface ExportMenuProps {
  latex: string;
}

export function ExportMenu({ latex }: ExportMenuProps) {
  const disabled = latex.trim() === '';

  const isDarkTheme = () =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  const handleDownload = async (format: ExportFormat) => {
    if (disabled) return;
    const loading = toast.loading(`Rendering ${format.toUpperCase()}…`);
    try {
      const options = { latex, dark: isDarkTheme() };
      if (format === 'png') await exportAsPng(options);
      else if (format === 'svg') await exportAsSvg(options);
      else await exportAsPdf({ latex });
      toast.success(`${format.toUpperCase()} downloaded`, { id: loading });
    } catch (error) {
      toast.error('Export failed', {
        id: loading,
        description:
          error instanceof Error
            ? error.message
            : 'Something went wrong while rendering the equation.',
      });
    }
  };

  const handleCopyImage = async () => {
    if (disabled) return;
    const loading = toast.loading('Rendering image…');
    const result = await copyEquationAsImage({ latex, dark: isDarkTheme() });
    if (result === 'success') {
      toast.success('Equation image copied', {
        id: loading,
        description: 'Paste it directly into slides, docs or chat.',
      });
    } else if (result === 'unsupported') {
      toast.warning('Image copy is not supported here', {
        id: loading,
        description: 'Use “Download PNG” instead.',
      });
    } else {
      toast.error('Could not copy the image', { id: loading });
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {DOWNLOAD_EXPORTS.map((item) => (
          <button
            key={item.format}
            type="button"
            disabled={disabled}
            onClick={() => handleDownload(item.format)}
            className={cn(
              'flex flex-col items-start gap-1 rounded-lg border bg-card p-3 text-left transition-colors',
              'hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              'disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
            )}
          >
            <span className="flex items-center gap-1.5 text-xs font-medium">
              <item.icon className="size-3.5 text-primary" />
              {item.label}
            </span>
            <span className="text-[11px] leading-snug text-muted-foreground">{item.hint}</span>
          </button>
        ))}

        <button
          type="button"
          disabled={disabled}
          onClick={handleCopyImage}
          className={cn(
            'flex flex-col items-start gap-1 rounded-lg border bg-card p-3 text-left transition-colors',
            'hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
          )}
        >
          <span className="flex items-center gap-1.5 text-xs font-medium">
            <ClipboardCopy className="size-3.5 text-primary" />
            Copy as image
          </span>
          <span className="text-[11px] leading-snug text-muted-foreground">
            Straight to your clipboard
          </span>
        </button>
      </div>

      <p className="text-[11px] leading-relaxed text-muted-foreground">
        {disabled
          ? 'Write an equation above to unlock exports.'
          : 'Exports render at 3× resolution and follow your current theme.'}
      </p>
    </div>
  );
}
