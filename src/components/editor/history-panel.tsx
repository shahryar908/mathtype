'use client';

import { useMemo } from 'react';
import { History, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { renderKatex } from '@/lib/katex';
import type { RecentEquation } from '@/types/math';

interface HistoryPanelProps {
  items: RecentEquation[];
  onRestore: (latex: string) => void;
  onClear: () => void;
}

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
});

export function HistoryPanel({ items, onRestore, onClear }: HistoryPanelProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground">Recent equations</p>
        {items.length > 0 && (
          <Button size="sm" variant="ghost" onClick={onClear} aria-label="Clear history">
            <Trash2 className="size-3.5" />
            Clear
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex h-24 flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-muted-foreground">
          <History className="size-5 opacity-40" />
          <p className="max-w-52 text-center text-xs">
            Equations you write are saved here automatically — in your browser only.
          </p>
        </div>
      ) : (
        <ul className="space-y-1.5">
          {items.map((item) => (
            <HistoryRow key={item.id} item={item} onRestore={onRestore} />
          ))}
        </ul>
      )}
    </div>
  );
}

function HistoryRow({ item, onRestore }: { item: RecentEquation; onRestore: (latex: string) => void }) {
  const html = useMemo(() => renderKatex(item.latex, false), [item.latex]);

  return (
    <li>
      <button
        type="button"
        onClick={() => onRestore(item.latex)}
        aria-label={`Restore equation from ${timeFormatter.format(item.savedAt)}`}
        className="block w-full rounded-lg border bg-card p-2 text-left transition-colors hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
      >
        <span
          className="preview-scroll block overflow-hidden text-center"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <span className="mt-1 block text-right text-[10px] text-muted-foreground">
          {timeFormatter.format(item.savedAt)}
        </span>
      </button>
    </li>
  );
}
