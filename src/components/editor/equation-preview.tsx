'use client';

import { useMemo } from 'react';
import { Sigma } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { isValidLatex, renderKatex } from '@/lib/katex';

interface EquationPreviewProps {
  latex: string;
}

export function EquationPreview({ latex }: EquationPreviewProps) {
  const isEmpty = latex.trim() === '';
  const html = useMemo(() => renderKatex(latex, true), [latex]);
  const valid = useMemo(() => isValidLatex(latex), [latex]);
  const lines = useMemo(() => (latex.match(/\\\\|\n/g) ?? []).length + 1, [latex]);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0 p-4">
        <CardTitle className="text-sm font-semibold">Live preview</CardTitle>
        {!isEmpty &&
          (valid ? (
            <Badge variant="success">Valid LaTeX</Badge>
          ) : (
            <Badge variant="warning">Check syntax</Badge>
          ))}
      </CardHeader>
      <CardContent className="p-4 pt-0">
        {isEmpty ? (
          <div className="flex h-24 flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-muted-foreground">
            <Sigma className="size-5 opacity-40" />
            <p className="text-xs">Your rendered equation appears here as you type.</p>
          </div>
        ) : (
          <div
            className="preview-scroll min-h-24 rounded-lg border bg-muted/30 px-3 text-center"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}
        <p className="mt-2 text-[11px] text-muted-foreground" aria-live="polite">
          {latex.length} {latex.length === 1 ? 'character' : 'characters'} · {lines}{' '}
          {lines === 1 ? 'line' : 'lines'}
        </p>
      </CardContent>
    </Card>
  );
}
