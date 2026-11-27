'use client';

import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { renderKatex } from '@/lib/katex';
import { MATH_TEMPLATES, TEMPLATE_CATEGORIES, getTemplateById } from '@/lib/math-templates';
import type { MathTemplate, TemplateCategoryId } from '@/types/math';
import { cn } from '@/lib/utils';

type TemplateFilter = 'All' | TemplateCategoryId;
type InsertionMode = 'replace' | 'insert';

interface TemplateLibraryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (latex: string, mode: InsertionMode) => void;
}

export function TemplateLibraryDialog({ open, onOpenChange, onApply }: TemplateLibraryDialogProps) {
  const [filter, setFilter] = useState<TemplateFilter>('All');
  const [mode, setMode] = useState<InsertionMode>('replace');
  const recentIdsStore = useLocalStorage<string[]>('recent-templates', []);

  const templates = useMemo(
    () =>
      filter === 'All'
        ? MATH_TEMPLATES
        : MATH_TEMPLATES.filter((template) => template.category === filter),
    [filter],
  );

  const recentTemplates = useMemo(
    () =>
      recentIdsStore.value
        .map((id) => getTemplateById(id))
        .filter((template): template is MathTemplate => Boolean(template))
        .slice(0, 6),
    [recentIdsStore.value],
  );

  const apply = (template: MathTemplate) => {
    recentIdsStore.setValue((previous) =>
      [template.id, ...previous.filter((id) => id !== template.id)].slice(0, 8),
    );
    onApply(template.latex, mode);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Template library</DialogTitle>
          <DialogDescription>
            Click any formula to load it into the editor — then edit every part of it.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex rounded-lg border bg-muted/50 p-0.5 text-xs font-medium"
            role="group"
            aria-label="Insertion mode"
          >
            <button
              type="button"
              onClick={() => setMode('replace')}
              className={cn(
                'rounded-md px-2.5 py-1 transition-colors cursor-pointer',
                mode === 'replace' ? 'bg-card shadow-sm' : 'text-muted-foreground',
              )}
            >
              Replace equation
            </button>
            <button
              type="button"
              onClick={() => setMode('insert')}
              className={cn(
                'rounded-md px-2.5 py-1 transition-colors cursor-pointer',
                mode === 'insert' ? 'bg-card shadow-sm' : 'text-muted-foreground',
              )}
            >
              Insert at cursor
            </button>
          </div>

          {recentTemplates.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Recent:</span>
              {recentTemplates.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => apply(template)}
                  className="rounded-full border bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground cursor-pointer"
                >
                  {template.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', ...TEMPLATE_CATEGORIES] as const).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                filter === category
                  ? 'border-primary/60 bg-primary/10 text-primary'
                  : 'bg-card text-muted-foreground hover:bg-accent',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {templates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => apply(template)}
              aria-label={`Load template: ${template.name}`}
              className="rounded-lg border bg-card p-3 text-left transition-all hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">{template.name}</span>
                <Badge variant="secondary" className="text-[10px]">
                  {template.category}
                </Badge>
              </div>
              <div
                className="preview-scroll mt-2 rounded-md bg-muted/50 px-2 py-1.5 text-center"
                dangerouslySetInnerHTML={{ __html: renderKatex(template.latex, true) }}
              />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
