'use client';

import { useEffect, useRef, useState } from 'react';
import { MathfieldElement } from 'mathlive';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { useClipboard } from '@/hooks/use-clipboard';
import { cn } from '@/lib/utils';

const INITIAL_FORMULA = 'x=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}';

// MathLive serves its fonts from this path (copied into /public/fonts).
MathfieldElement.fontsDirectory = '/fonts/';
MathfieldElement.soundsDirectory = null;

/**
 * Interactive editor demo for the hero section. Loaded client-only so
 * MathLive never runs during server-side rendering.
 */
export function HeroEditor() {
  const mathfieldRef = useRef<MathfieldElement | null>(null);
  const [latex, setLatex] = useState(INITIAL_FORMULA);
  const { copied, copyText } = useClipboard();

  useEffect(() => {
    const mf = mathfieldRef.current;
    if (!mf) return;

    mf.setValue(INITIAL_FORMULA);
    setLatex(mf.getValue('latex'));

    const handleInput = () => setLatex(mf.getValue('latex'));
    mf.addEventListener('input', handleInput);
    return () => mf.removeEventListener('input', handleInput);
  }, []);

  const handleCopy = async () => {
    const success = await copyText(latex);
    if (success) {
      toast.success('LaTeX copied to clipboard');
    } else {
      toast.error('Could not access the clipboard');
    }
  };

  return (
    <div className="ms-fade-in rounded-2xl border bg-card shadow-xl shadow-indigo-500/10">
      <div className="flex items-center justify-between border-b px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 text-xs font-medium text-muted-foreground">
            Live editor — go ahead, edit this formula
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy LaTeX"
          className="inline-flex h-7 items-center gap-1 rounded-md border bg-background/60 px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          LaTeX
        </button>
      </div>

      <math-field
        ref={mathfieldRef}
        aria-label="Interactive equation demo"
        className="block w-full px-5 py-6 text-2xl sm:text-3xl"
      />

      <div className="border-t px-4 py-2.5">
        <code
          className={cn(
            'block truncate font-mono text-xs text-muted-foreground',
            latex && 'text-foreground/70',
          )}
        >
          {latex || '…'}
        </code>
      </div>
    </div>
  );
}

export default HeroEditor;
