'use client';

import { Check, ClipboardCopy, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useClipboard } from '@/hooks/use-clipboard';

interface LatexPanelProps {
  latex: string;
  getMathML: () => string | null;
}

export function LatexPanel({ latex, getMathML }: LatexPanelProps) {
  const { copied, copyText } = useClipboard();

  const requireEquation = () => {
    if (!latex.trim()) {
      toast.info('Type an equation first');
      return false;
    }
    return true;
  };

  const handleCopyLatex = async () => {
    if (!requireEquation()) return;
    const succeeded = await copyText(latex);
    if (succeeded) {
      toast.success('LaTeX copied to clipboard');
    } else {
      toast.error('Could not access the clipboard', {
        description: 'Your browser blocked clipboard access.',
      });
    }
  };

  const handleCopyMathML = async () => {
    if (!requireEquation()) return;
    const mathml = getMathML();
    if (!mathml) {
      toast.error('MathML is not available yet', {
        description: 'Give the editor a moment, then try again.',
      });
      return;
    }
    const succeeded = await copyText(mathml);
    if (succeeded) {
      toast.success('MathML copied', {
        description: 'Paste into Word or Google Docs as an editable equation.',
      });
    } else {
      toast.error('Could not access the clipboard');
    }
  };

  return (
    <div className="space-y-3">
      <div>
        <p className="mb-1.5 text-xs font-medium text-muted-foreground">LaTeX output</p>
        <pre className="max-h-40 overflow-auto whitespace-pre-wrap break-all rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-relaxed">
          {latex || <span className="text-muted-foreground">Your LaTeX will appear here as you type…</span>}
        </pre>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={handleCopyLatex}>
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          Copy LaTeX
        </Button>
        <Button size="sm" variant="outline" onClick={handleCopyMathML}>
          <ClipboardCopy className="size-3.5" />
          Copy MathML
        </Button>
      </div>

      <p className="text-[11px] leading-relaxed text-muted-foreground">
        MathML pastes as a native, editable equation in Microsoft Word and Google Docs. LaTeX works
        in Overleaf, Moodle, Notion and GitHub.
      </p>
    </div>
  );
}
