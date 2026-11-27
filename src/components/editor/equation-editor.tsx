'use client';

import type { RefObject } from 'react';
import type { MathfieldElement } from 'mathlive';
import { Card } from '@/components/ui/card';

interface EquationEditorProps {
  mathfieldRef: RefObject<MathfieldElement | null>;
  isEmpty: boolean;
}

/**
 * Hosts the MathLive <math-field> custom element.
 * The element itself is created by React but powered by MathLive, which is
 * only imported in client-only chunks.
 */
export function EquationEditor({ mathfieldRef, isEmpty }: EquationEditorProps) {
  return (
    <Card className="overflow-hidden">
      <div className="flex min-h-9 items-center justify-between border-b bg-muted/40 px-4 py-2">
        <span className="text-xs font-medium text-muted-foreground">Equation input</span>
        <span className="hidden text-xs text-muted-foreground sm:inline">
          Shift+Enter for a new line · Tab between placeholders
        </span>
      </div>

      <div className="relative">
        <math-field
          ref={mathfieldRef}
          aria-label="Math equation input"
          className="block min-h-[220px] w-full px-4 py-6 text-2xl sm:min-h-[280px] sm:text-3xl"
        />
        {isEmpty && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
            <p className="max-w-sm text-center text-sm text-muted-foreground">
              Start typing an equation — or insert a symbol from the panels.
            </p>
          </div>
        )}
      </div>

      <div className="border-t bg-muted/20 px-4 py-2">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium">Tip:</span> type LaTeX like{' '}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">\frac</code> or{' '}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">\sqrt</code> — it
          converts into math as you type.
        </p>
      </div>
    </Card>
  );
}
