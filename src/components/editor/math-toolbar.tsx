'use client';

import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Brain,
  Divide,
  Equal,
  Grid3x3,
  Infinity as InfinityIcon,
  Languages,
  Layers,
  MoveHorizontal,
  Plus,
  Radical,
  Search,
  Sigma,
  Spline,
  Superscript,
  Triangle,
  Variable,
  type LucideIcon,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tooltip } from '@/components/ui/tooltip';
import { renderKatex } from '@/lib/katex';
import {
  MATRIX_ENVIRONMENTS,
  SYMBOL_CATEGORIES,
  buildMatrixLatex,
  getMatrixDelimiterLabel,
  getSymbolById,
  getSymbolsByCategory,
  searchSymbols,
} from '@/lib/math-symbols';
import type { MathSymbol, MathSymbolCategoryId, MatrixEnvironment } from '@/types/math';
import { cn } from '@/lib/utils';

const CATEGORY_ICONS: Record<MathSymbolCategoryId, LucideIcon> = {
  basic: Plus,
  fractions: Divide,
  exponents: Superscript,
  roots: Radical,
  algebra: Variable,
  calculus: InfinityIcon,
  trigonometry: Activity,
  limits: MoveHorizontal,
  summations: Sigma,
  integrals: Spline,
  matrices: Grid3x3,
  greek: Languages,
  relations: Equal,
  sets: Layers,
  statistics: BarChart3,
  geometry: Triangle,
  logic: Brain,
};

interface MathToolbarProps {
  onInsert: (latex: string, symbol?: MathSymbol) => void;
  recentIds: string[];
}

function SymbolButton({
  symbol,
  onInsert,
}: {
  symbol: MathSymbol;
  onInsert: MathToolbarProps['onInsert'];
}) {
  const html = useMemo(() => renderKatex(symbol.latex), [symbol.latex]);
  const sizeClass =
    symbol.latex.length > 20 ? 'text-[10px]' : symbol.latex.length > 12 ? 'text-xs' : 'text-sm';

  return (
    <Tooltip
      content={
        <span className="block space-y-0.5">
          <span className="block font-medium">{symbol.name}</span>
          <span className="block font-mono opacity-70">{symbol.latex}</span>
        </span>
      }
    >
      <button
        type="button"
        aria-label={`Insert ${symbol.name}`}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => onInsert(symbol.latex, symbol)}
        className={cn(
          'flex h-10 items-center justify-center overflow-hidden rounded-md border bg-card px-1 transition-colors',
          'hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          'cursor-pointer',
          sizeClass,
        )}
      >
        <span className="pointer-events-none" dangerouslySetInnerHTML={{ __html: html }} />
      </button>
    </Tooltip>
  );
}

function MatrixBuilder({ onInsert }: { onInsert: (latex: string) => void }) {
  const [rows, setRows] = useState(2);
  const [columns, setColumns] = useState(2);
  const [environment, setEnvironment] = useState<MatrixEnvironment>('pmatrix');

  const dimensionOptions = [2, 3, 4, 5, 6];

  return (
    <div className="mt-3 rounded-lg border bg-muted/40 p-3">
      <p className="mb-2 text-xs font-medium text-muted-foreground">Custom matrix</p>
      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Matrix rows"
          value={rows}
          onChange={(event) => setRows(Number(event.target.value))}
          className="h-8 cursor-pointer rounded-md border border-input bg-card px-2 text-xs shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {dimensionOptions.map((n) => (
            <option key={n} value={n}>
              {n} rows
            </option>
          ))}
        </select>
        <select
          aria-label="Matrix columns"
          value={columns}
          onChange={(event) => setColumns(Number(event.target.value))}
          className="h-8 cursor-pointer rounded-md border border-input bg-card px-2 text-xs shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {dimensionOptions.map((n) => (
            <option key={n} value={n}>
              {n} columns
            </option>
          ))}
        </select>
        <select
          aria-label="Matrix delimiters"
          value={environment}
          onChange={(event) => setEnvironment(event.target.value as MatrixEnvironment)}
          className="h-8 cursor-pointer rounded-md border border-input bg-card px-2 text-xs shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {MATRIX_ENVIRONMENTS.map((env) => (
            <option key={env} value={env}>
              {getMatrixDelimiterLabel(env)}
            </option>
          ))}
        </select>
        <Button
          size="sm"
          onClick={() => onInsert(buildMatrixLatex(rows, columns, environment))}
        >
          Insert
        </Button>
      </div>
    </div>
  );
}

export function MathToolbar({ onInsert, recentIds }: MathToolbarProps) {
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim();
  const results = useMemo(() => searchSymbols(trimmedQuery), [trimmedQuery]);
  const recentSymbols = useMemo(
    () =>
      recentIds
        .map((id) => getSymbolById(id))
        .filter((symbol): symbol is MathSymbol => Boolean(symbol))
        .slice(0, 8),
    [recentIds],
  );

  return (
    <div className="rounded-xl border bg-card shadow-sm">
      <div className="border-b p-3">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search symbols…"
            aria-label="Search the symbol library"
            className="pl-8"
          />
        </div>
      </div>

      <div className="overflow-y-auto p-2 lg:max-h-[calc(100vh-8.5rem)]">
        {trimmedQuery ? (
          <div>
            <p className="px-2 pb-2 pt-1 text-xs font-medium text-muted-foreground">
              {results.length === 0
                ? `No symbols match “${trimmedQuery}”`
                : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}
            </p>
            {results.length > 0 && (
              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5">
                {results.map((symbol) => (
                  <SymbolButton key={symbol.id} symbol={symbol} onInsert={onInsert} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {recentSymbols.length > 0 && (
              <div className="mb-2 border-b pb-2">
                <p className="px-2 pb-2 pt-1 text-xs font-medium text-muted-foreground">
                  Recently used
                </p>
                <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5">
                  {recentSymbols.map((symbol) => (
                    <SymbolButton key={symbol.id} symbol={symbol} onInsert={onInsert} />
                  ))}
                </div>
              </div>
            )}

            <Accordion type="multiple" defaultValue={['basic']}>
              {SYMBOL_CATEGORIES.map((category) => {
                const Icon = CATEGORY_ICONS[category.id];
                const symbols = getSymbolsByCategory(category.id);
                return (
                  <AccordionItem key={category.id} value={category.id} className="border-b-0">
                    <AccordionTrigger className="py-2.5">
                      <span className="flex flex-1 items-center gap-2.5 text-sm">
                        <Icon className="size-4 shrink-0 text-muted-foreground" />
                        {category.name}
                        <span className="ml-auto mr-1 text-[10px] font-normal text-muted-foreground">
                          {symbols.length}
                        </span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-3">
                      <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5">
                        {symbols.map((symbol) => (
                          <SymbolButton key={symbol.id} symbol={symbol} onInsert={onInsert} />
                        ))}
                      </div>
                      {category.id === 'matrices' && (
                        <MatrixBuilder onInsert={(latex) => onInsert(latex)} />
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </>
        )}
      </div>
    </div>
  );
}
