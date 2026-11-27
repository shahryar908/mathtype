'use client';

import { useCallback, useEffect, useState } from 'react';
import { MathfieldElement } from 'mathlive';
import { Keyboard, LayoutTemplate, Redo2, Trash2, Undo2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip } from '@/components/ui/tooltip';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { LAST_EQUATION_KEY, useMathEditor } from '@/hooks/use-math-editor';
import { createId } from '@/lib/utils';
import type { MathSymbol, RecentEquation } from '@/types/math';
import { EquationEditor } from '@/components/editor/equation-editor';
import { EquationPreview } from '@/components/editor/equation-preview';
import { ExportMenu } from '@/components/editor/export-menu';
import { HistoryPanel } from '@/components/editor/history-panel';
import { LatexPanel } from '@/components/editor/latex-panel';
import { MathToolbar } from '@/components/editor/math-toolbar';
import { ShortcutsDialog } from '@/components/editor/shortcuts-dialog';
import { TemplateLibraryDialog } from '@/components/editor/template-library';

// MathLive serves its fonts from /public/fonts; keypress sounds are disabled
// so the app never requests audio assets.
MathfieldElement.fontsDirectory = '/fonts/';
MathfieldElement.soundsDirectory = null;

export default function EditorWorkspace() {
  const editor = useMathEditor();
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const recentSymbolIdsStore = useLocalStorage<string[]>('recent-symbols', []);
  const historyStore = useLocalStorage<RecentEquation[]>('history', []);

  // Autosave the current equation and keep a local history of recent ones.
  useEffect(() => {
    if (!editor.ready) return;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(LAST_EQUATION_KEY, editor.latex);
      } catch {
        // Storage may be unavailable — editing still works.
      }
      if (editor.latex.trim()) {
        historyStore.setValue((previous) => {
          if (previous[0]?.latex === editor.latex) return previous;
          const entry: RecentEquation = {
            id: createId(),
            latex: editor.latex,
            savedAt: Date.now(),
          };
          return [entry, ...previous.filter((item) => item.latex !== editor.latex)].slice(0, 10);
        });
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, [editor.latex, editor.ready, historyStore]);

  // Global shortcut: Ctrl/Cmd + / toggles the shortcuts dialog.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === '/') {
        event.preventDefault();
        setShortcutsOpen((value) => !value);
      }
    };
    window.addEventListener('keydown', onKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', onKeyDown, { capture: true });
  }, []);

  const insert = editor.insert;
  const setRecentSymbolIds = recentSymbolIdsStore.setValue;

  const handleInsert = useCallback(
    (latex: string, symbol?: MathSymbol) => {
      insert(latex);
      if (symbol) {
        setRecentSymbolIds((previous) =>
          [symbol.id, ...previous.filter((id) => id !== symbol.id)].slice(0, 12),
        );
      }
    },
    [insert, setRecentSymbolIds],
  );

  const handleApplyTemplate = useCallback(
    (latex: string, mode: 'replace' | 'insert') => {
      if (mode === 'insert') {
        editor.insert(latex);
        toast.success('Template inserted at the cursor');
      } else {
        editor.replaceAll(latex);
        toast.success('Template loaded', {
          description: 'The previous equation was replaced.',
        });
      }
    },
    [editor],
  );

  const handleRestore = useCallback(
    (latex: string) => {
      editor.replaceAll(latex);
      toast.success('Equation restored');
    },
    [editor],
  );

  return (
    <main className="mx-auto w-full max-w-[1600px] flex-1 px-3 py-4 sm:px-6">
      <div className="grid items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)_360px]">
        {/* Left: symbol library */}
        <aside className="order-2 lg:sticky lg:top-20 lg:order-1" aria-label="Symbol library">
          <MathToolbar onInsert={handleInsert} recentIds={recentSymbolIdsStore.value} />
        </aside>

        {/* Center: the equation editor */}
        <section className="order-1 space-y-4 lg:order-2" aria-label="Equation editor">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Equation Editor</h1>
              <p className="text-xs text-muted-foreground">Autosaved in this browser</p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Tooltip content="Undo (Ctrl+Z)">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Undo"
                  onClick={editor.undo}
                >
                  <Undo2 />
                </Button>
              </Tooltip>
              <Tooltip content="Redo (Ctrl+Shift+Z)">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Redo"
                  onClick={editor.redo}
                >
                  <Redo2 />
                </Button>
              </Tooltip>
              <Tooltip content="Clear the equation">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Clear equation"
                  disabled={!editor.latex}
                  onClick={editor.clear}
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 />
                </Button>
              </Tooltip>
              <Button
                variant="secondary"
                size="sm"
                className="ml-1"
                onClick={() => setTemplatesOpen(true)}
              >
                <LayoutTemplate className="size-3.5" />
                Templates
              </Button>
              <Tooltip content="Keyboard shortcuts (Ctrl+/)">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Keyboard shortcuts"
                  onClick={() => setShortcutsOpen(true)}
                >
                  <Keyboard />
                </Button>
              </Tooltip>
            </div>
          </div>

          <EquationEditor mathfieldRef={editor.mathfieldRef} isEmpty={!editor.latex} />
        </section>

        {/* Right: output, export and history */}
        <aside
          className="order-3 space-y-4 lg:sticky lg:top-20"
          aria-label="Equation output and export"
        >
          <EquationPreview latex={editor.latex} />

          <Card>
            <CardContent className="p-4">
              <Tabs defaultValue="latex">
                <TabsList className="w-full">
                  <TabsTrigger value="latex">LaTeX</TabsTrigger>
                  <TabsTrigger value="export">Export</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>
                <TabsContent value="latex">
                  <LatexPanel latex={editor.latex} getMathML={editor.getMathML} />
                </TabsContent>
                <TabsContent value="export">
                  <ExportMenu latex={editor.latex} />
                </TabsContent>
                <TabsContent value="history">
                  <HistoryPanel
                    items={historyStore.value}
                    onRestore={handleRestore}
                    onClear={() => historyStore.setValue([])}
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </aside>
      </div>

      <TemplateLibraryDialog
        open={templatesOpen}
        onOpenChange={setTemplatesOpen}
        onApply={handleApplyTemplate}
      />
      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </main>
  );
}
